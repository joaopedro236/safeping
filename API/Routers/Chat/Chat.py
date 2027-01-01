import asyncio
import json
from datetime import datetime
from zoneinfo import ZoneInfo
from Services.notification import notification
from fastapi import APIRouter, WebSocket, WebSocketDisconnect

from Database.Conn.redis import get_redis
from Security.Crypt.crypt import aes_encrypt
from Security.Crypt.decrypt import aes_decrypt
from Routers.Chat.saveMessage import save_database
from Routers.Chat.getHistoryChat import get_history
from Routers.Chat.deleteMessage import delete


router = APIRouter()


@router.websocket("/ws/{room_id}/{user_id}/{receiver_id}")
async def chat(websocket: WebSocket, room_id: str, user_id: str, receiver_id: str):
    await websocket.accept()

    authenticated_user_id = websocket.scope.get("user_id")

    if not authenticated_user_id or str(user_id) != str(authenticated_user_id):
        await websocket.close(code=1008)
        return

    redis = get_redis()
    channel = f"chat:{room_id}"
    presence_key = f"online:{room_id}:{user_id}"
    
    await redis.set(presence_key, "1", ex=3600)

    pubsub = redis.pubsub()
    await pubsub.subscribe(channel)

    async def forward_messages():
        async for event in pubsub.listen():
            if event["type"] != "message":
                continue

            data = json.loads(event["data"])

            if data.get("type") == "typing" and str(data.get("sender_id")) == str(user_id):
                continue

            await websocket.send_json(data)

    listener = asyncio.create_task(forward_messages())

    try:
        history = await asyncio.to_thread(get_history, user_id, receiver_id)

        for item in history:
            item["content"] = (
                aes_decrypt(item["content"])
                if item["content"]
                else ""
            )

        await websocket.send_json({
            "type": "history",
            "messages": history
        })

        while True:
            message = await websocket.receive_text()
            data = json.loads(message)

            if data.get("type") == "typing":
                await redis.publish(channel, json.dumps({
                    "type": "typing",
                    "typing": data.get("typing", False),
                    "sender_id": user_id
                }))
                continue

            if data.get("type") == "delete":
                message_id = int(data.get("id"))

                delete_message = await asyncio.to_thread(
                    delete, message_id, int(user_id)
                )

                if delete_message.get("Status"):
                    await redis.publish(channel, json.dumps({
                        "type": "delete",
                        "Status": True,
                        "id": message_id
                    }))
                else:
                    await websocket.send_json({
                        "type": "delete",
                        "Status": False,
                        "Error": delete_message.get("Error")
                    })

                continue

            gif = data.get("gif")
            text = data.get("message") or ""

            if not text.strip() and not gif:
                continue

            crypt_message = aes_encrypt(text) if text else ""

            save = await asyncio.to_thread(
                save_database,
                crypt_message,
                user_id,
                receiver_id,
                gif
            )

            if not save.get("Status"):
                await websocket.send_json({
                    "error": "Erro ao salvar mensagem",
                    "details": save.get("Error")
                })
                continue

            now = datetime.now(
                ZoneInfo("America/Sao_Paulo")
            ).isoformat()

            await redis.publish(channel, json.dumps({
                "type": "message",
                "id": save["id"],
                "sender_id": user_id,
                "message": text,
                "created_at": now,
                "gif": gif
            }))

            
            is_receiver_online = await redis.exists(f"online:{room_id}:{receiver_id}")

            if not is_receiver_online:
                push_text = text.strip() if text.strip() else "Enviou um GIF"
                asyncio.create_task(
                    asyncio.to_thread(notification, push_text, receiver_id)
                )

    except WebSocketDisconnect:
        print(f"{user_id} desconectou")

    finally:
        await redis.delete(presence_key)

        listener.cancel()
        try:
            await listener
        except asyncio.CancelledError:
            pass

        await pubsub.unsubscribe(channel)
        await pubsub.aclose()

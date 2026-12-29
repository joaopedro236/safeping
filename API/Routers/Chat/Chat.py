
import asyncio
import json
from datetime import datetime
from zoneinfo import ZoneInfo

from fastapi import APIRouter, WebSocket, WebSocketDisconnect

from Security.Crypt.crypt import aes_encrypt
from Security.Crypt.decrypt import aes_decrypt
from Routers.Chat.saveMessage import save_database
from Routers.Chat.getHistoryChat import get_history
from Routers.Chat.deleteMessage import delete


router = APIRouter()
active_rooms = {}


@router.websocket("/ws/{room_id}/{user_id}/{receiver_id}")
async def chat(websocket: WebSocket, room_id: str, user_id: str, receiver_id: str):
    await websocket.accept()

    authenticated_user_id = websocket.scope.get("user_id")

    if not authenticated_user_id or str(user_id) != str(authenticated_user_id):
        await websocket.close(code=1008)
        return

    if room_id not in active_rooms:
        active_rooms[room_id] = {}

    active_rooms[room_id][user_id] = websocket

    try:
        history = await asyncio.to_thread(
            get_history, user_id, receiver_id
        )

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
                for uid, conn in list(active_rooms[room_id].items()):
                    if uid != user_id:
                        await conn.send_json({
                            "type": "typing",
                            "typing": data.get("typing", False)
                        })
                continue

            elif data.get("type") == "delete":
                message_id = int(data.get("id"))

                delete_message = await asyncio.to_thread(
                    delete, message_id, int(user_id)
                )

                if delete_message.get("Status"):
                    for uid, conn in list(active_rooms[room_id].items()):
                        await conn.send_json({
                            "type": "delete",
                            "Status": True,
                            "id": message_id
                        })
                else:
                    await websocket.send_json({
                        "type": "delete",
                        "Status": False,
                        "Error": delete_message.get("Error")
                    })

                continue

            gif = data.get("gif")
            text = data.get("message") or ""

            # Ignora mensagens completamente vazias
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

            for uid, conn in list(active_rooms[room_id].items()):
                await conn.send_json({
                    "type": "message",
                    "id": save["id"],
                    "sender_id": user_id,
                    "message": text,
                    "created_at": now,
                    "gif": gif
                })

    except WebSocketDisconnect:
        print(f"{user_id} desconectou")

    finally:
        if room_id in active_rooms and user_id in active_rooms[room_id]:
            del active_rooms[room_id][user_id]

            if not active_rooms[room_id]:
                del active_rooms[room_id]

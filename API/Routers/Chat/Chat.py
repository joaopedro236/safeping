import asyncio
import json
from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from Security.Crypt.crypt import aes_encrypt
from Routers.Chat.saveMessage import save_database
from Routers.Chat.getHistoryChat import get_history
from Security.Crypt.decrypt import aes_decrypt
from datetime import datetime
from zoneinfo import ZoneInfo
from Routers.Chat.deleteMessage import delete

router = APIRouter()
active_rooms = {}


@router.websocket("/ws/{room_id}/{user_id}/{receiver_id}")
async def chat(websocket: WebSocket, room_id: str, user_id: str, receiver_id: str):
    await websocket.accept()
    if room_id not in active_rooms:
        active_rooms[room_id] = {}

    active_rooms[room_id][user_id] = websocket
    authenticated_user_id = websocket.scope.get("user_id")

    if not authenticated_user_id:
        await websocket.close(code=1008)
        return

    if str(user_id) != str(authenticated_user_id):
        await websocket.close(code=1008)
        return
    try:
        history = await asyncio.to_thread(get_history, user_id, receiver_id)
        for item in history:
            item["content"] = aes_decrypt(item["content"])
        await websocket.send_json({"type": "history", "messages": history})
        while True:
            message = await websocket.receive_text()
            data = json.loads(message)
            if data.get("type") == "typing":
                for uid, conn in active_rooms[room_id].items():
                    if uid != user_id:
                        await conn.send_json(
                            {"type": "typing", "typing": data["typing"]}
                        )
                continue
            elif data.get("type") == "delete":

                message_id = int(data.get("id"))

                deleteMessage = await asyncio.to_thread(
                    delete, message_id, int(user_id)
                )

                if deleteMessage.get("Status"):

                    for uid, conn in list(active_rooms[room_id].items()):
                        try:
                            await conn.send_json({
                                "type": "delete",
                                "Status": True,
                                "id": message_id
                            })
                        except Exception as e:
                            print(f"Erro ao enviar exclusão para {uid}: {e}")

                else:
                    await websocket.send_json({
                        "type": "delete",
                        "Status": False,
                        "Error": deleteMessage.get("Error")
                    })

                continue
            crypt_message = aes_encrypt(data["message"])
            save = await asyncio.to_thread(
                save_database, crypt_message, user_id, receiver_id
            )
            if save.get("Error"):
                await websocket.send_json(
                    {"error": "Erro ao salvar mensagem", "details": save["Error"]}
                )
                continue

            for uid, conn in active_rooms[room_id].items():
                if uid != user_id:
                    now = datetime.now(ZoneInfo("America/Sao_Paulo")).isoformat()
                    await conn.send_json(
                        {
                            "type": "message",
                            "id": save["id"],
                            "sender_id": user_id,
                            "message": data["message"],
                            "created_at": now,
                        }
                    )
    except WebSocketDisconnect:
        print(f"{user_id} desconectou")
    finally:
        if room_id in active_rooms and user_id in active_rooms[room_id]:
            del active_rooms[room_id][user_id]
            if not active_rooms[room_id]:
                del active_rooms[room_id]

import asyncio
import json
from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from Security.Crypt.crypt import aes_encrypt
from Routers.Chat.saveMessage import save_database
from Routers.Chat.getHistoryChat import get_history
from Security.Crypt.decrypt import aes_decrypt
from datetime import datetime
from zoneinfo import ZoneInfo
router = APIRouter()
active_rooms = {}


@router.websocket("/ws/{room_id}/{user_id}/{receiver_id}")
async def chat(websocket: WebSocket, room_id: str, user_id: str, receiver_id: str):
    await websocket.accept()
    if room_id not in active_rooms:
        active_rooms[room_id] = {}

    active_rooms[room_id][user_id] = websocket
    history = await asyncio.to_thread(get_history, user_id, receiver_id)
    for item in history:
        item["content"] = aes_decrypt(item["content"])
    await websocket.send_json({"type": "history", "messages": history})
    try:
        while True:
            message = await websocket.receive_text()
            data = json.loads(message)
            if data.get("type") == "typing":
                for uid, conn in active_rooms[room_id].items():
                    if uid != user_id:
                        await conn.send_json({
                            "type": "typing",
                            "typing": data["typing"]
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
                        {"type": "message", "sender_id": user_id, "message": data["message"], 'created_at': now}
                    )
    except WebSocketDisconnect:
        print(f"{user_id} desconectou")
    finally:
        if room_id in active_rooms and user_id in active_rooms[room_id]:
            del active_rooms[room_id][user_id]
            if not active_rooms[room_id]:
                del active_rooms[room_id]

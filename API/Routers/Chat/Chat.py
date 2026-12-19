from fastapi import APIRouter, WebSocket, WebSocketDisconnect
router = APIRouter()
active_rooms = {}   
@router.websocket("/ws/{room_id}/{user_id}")
async def chat(websocket: WebSocket, room_id: str, user_id: str):
    await websocket.accept()
    if room_id not in active_rooms:
        active_rooms[room_id] = {}

    active_rooms[room_id][user_id] = websocket
    try:
        while True:
            message = await websocket.receive_text()
            for uid, conn in active_rooms[room_id].items():
                if uid != user_id:

                    await conn.send_text(f"{user_id}: {message}")
    except WebSocketDisconnect:
        print(f"{user_id} desconectou")
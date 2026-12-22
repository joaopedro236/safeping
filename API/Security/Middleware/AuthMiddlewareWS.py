from fastapi import WebSocket

from Database.Conn.user import connect_database, poolUser
from Database.Conn.release_database import release_database


async def auth_middlewareWS(websocket: WebSocket):
    token = websocket.cookies.get("user_session_token")

    if not token:
        await websocket.close(code=1008)
        return None

    conn = None
    cursor = None

    try:
        conn, cursor = connect_database()

        cursor.execute("""
            SELECT id FROM public.users
            WHERE session_token = %s
        """, (token,))

        user = cursor.fetchone()

        if not user:
            await websocket.close(code=1008)
            return None

        return user[0]

    finally:
        release_database(conn, cursor, poolUser)
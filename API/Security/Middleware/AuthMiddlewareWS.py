import asyncio

from Database.Conn.user import connect_database, poolUser
from Database.Conn.release_database import release_database


def verify_session(token: str):
    conn = None
    cursor = None

    try:
        conn, cursor = connect_database()

        cursor.execute("""
            SELECT id FROM public.users
            WHERE session_token = %s
        """, (token,))

        user = cursor.fetchone()
        return user[0] if user else None

    finally:
        release_database(conn, cursor, poolUser)


async def auth_middlewareWS(websocket):
    token = websocket.cookies.get("user_session_token")

    if not token:
        await websocket.close(code=1008)
        return None

    try:
        user_id = await asyncio.to_thread(verify_session, token)

        if user_id is None:
            await websocket.close(code=1008)
            return None

        return user_id

    except Exception:
        await websocket.close(code=1011)
        return None
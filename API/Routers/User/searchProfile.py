from fastapi import APIRouter, Body, Request
from Database.Conn.user import connect_database, poolUser
from Database.Conn.release_database import release_database
from Schema.User.searchProfile import SearchPayload

router = APIRouter()


@router.post("/searchProfile/{quantityProfile}")
def searchProfile(quantityProfile: int, data: SearchPayload, request: Request):
    conn = None
    cursor = None
    try:
        session_token = request.cookies.get("user_session_token")
        conn, cursor = connect_database()
        cursor.execute(
            """
    SELECT u.id, u.name, u.image_url
    FROM users u
    WHERE u.name ILIKE %s
    AND NOT (u.id = ANY(
        COALESCE(
            (SELECT blocked FROM users WHERE session_token = %s),
            ARRAY[]::integer[]
        )
    ))
    LIMIT %s
    """,
            (f"%{data.message}%", session_token, quantityProfile),
        )
        rows = cursor.fetchall()
        profiles = [{"id": row[0], "name": row[1], "image_url": row[2]} for row in rows]

        return {"Status": True, "profiles": profiles}
    except Exception as e:
        return {"Status": False, "Error": str(e)}
    finally:
        release_database(conn, cursor, poolUser)

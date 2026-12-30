from Database.Conn.user import connect_database, poolUser
from Database.Conn.release_database import release_database
from fastapi import APIRouter, Request
from Schema.User.block import blockSchema

router = APIRouter()


@router.post("/block")
def block(data: blockSchema, request: Request):
    conn = None
    cursor = None
    try:
        session_token = request.cookies.get("user_session_token")
        if not session_token:
            return {"Status": False, "Error": "not session_token"}
        conn, cursor = connect_database()
        cursor.execute(
            """
            UPDATE public.users AS u
            SET blocked = CASE
                WHEN target.id = ANY(COALESCE(u.blocked, '{}'))
                THEN COALESCE(u.blocked, '{}')
                ELSE array_append(COALESCE(u.blocked, '{}'), target.id)
            END
            FROM public.users AS target
            WHERE u.session_token = %s
            AND target.id = %s
            AND target.name = %s
            AND u.id != target.id
            RETURNING u.id
            """,
            (session_token, data.id, data.name),
        )

        result = cursor.fetchone()

        if not result:
            return {"Status": False, "Error": "User not found, invalid session, or already blocked"}

        conn.commit()

        return {"Status": True, "Message": "User blocked successfully"}
    except Exception as e:
        return {"Status": False, "Error": str(e)}
    finally:
        release_database(conn, cursor, poolUser)

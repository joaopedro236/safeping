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
            WITH requester AS MATERIALIZED (
                SELECT id
                FROM public.users
                WHERE session_token = %s
            ),
            target AS MATERIALIZED (
                SELECT id
                FROM public.users
                WHERE id = %s
            ),
            updated AS (
                UPDATE public.users AS u
                SET blocked = CASE
                    WHEN t.id = ANY(COALESCE(u.blocked, '{}'))
                    THEN COALESCE(u.blocked, '{}')
                    ELSE array_append(COALESCE(u.blocked, '{}'), t.id)
                END
                FROM requester AS r
                CROSS JOIN target AS t
                WHERE u.id = r.id
                AND u.id != t.id
                RETURNING u.id
            )
            SELECT
                EXISTS(SELECT 1 FROM updated),
                CASE
                    WHEN EXISTS(SELECT 1 FROM updated) THEN NULL
                    WHEN NOT EXISTS(SELECT 1 FROM requester) THEN 'Invalid session'
                    WHEN NOT EXISTS(SELECT 1 FROM target) THEN 'User not found'
                    WHEN EXISTS(
                        SELECT 1 FROM requester r
                        JOIN target t ON r.id = t.id
                    ) THEN 'Cannot block yourself'
                    ELSE 'Block update failed'
                END
            """,
            (session_token, data.id),
        )

        status, error = cursor.fetchone()

        if not status:
            return {"Status": False, "Error": error}

        conn.commit()

        return {"Status": True, "Message": "User blocked successfully"}
    except Exception as e:
        return {"Status": False, "Error": str(e)}
    finally:
        release_database(conn, cursor, poolUser)

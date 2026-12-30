from fastapi import APIRouter, Request
from Database.Conn.message import connect_database, poolMessage
from Database.Conn.release_database import release_database
from Security.Crypt.decrypt import aes_decrypt

router = APIRouter()


@router.get("/conversations")
def conversations(request: Request):
    conn = None
    cursor = None
    try:

        session_token = request.cookies.get("user_session_token")
        if not session_token:
            return {"Status": False, "Error": "Not session_token"}
        conn, cursor = connect_database()
        cursor.execute(
            """
    WITH me AS (
        SELECT id
        FROM public.users
        WHERE session_token = %s
    ),
    contacts AS (
        SELECT receiver_id AS user_id
        FROM public.messages
        WHERE sender_id = (SELECT id FROM me)

        UNION

        SELECT sender_id AS user_id
        FROM public.messages
        WHERE receiver_id = (SELECT id FROM me)
    )
    SELECT
        (SELECT id FROM me) AS my_id,
        u.id,
        u.name,
        u.image_url,
last_message.content AS last_message,
last_message.gif AS last_gif
    FROM contacts c
    JOIN public.users u ON u.id = c.user_id

    LEFT JOIN LATERAL (
        SELECT m.content, m.gif
        FROM public.messages m
        WHERE
            (m.sender_id = (SELECT id FROM me) AND m.receiver_id = u.id)
            OR
            (m.sender_id = u.id AND m.receiver_id = (SELECT id FROM me))
        ORDER BY m.created_at DESC, m.id DESC
        LIMIT 1
    ) last_message ON TRUE
WHERE NOT (
    u.id = ANY(
        COALESCE(
            (SELECT blocked FROM public.users WHERE session_token = %s),
            ARRAY[]::integer[]
        )
    )
)
    ORDER BY u.name;
    """,
            (session_token, session_token),
        )
        rows = cursor.fetchall()
        conversations_list = []

        for row in rows:
            conversations_list.append(
                {
                    "my_id": row[0],
                    "id": row[1],
                    "name": row[2],
                    "image_url": row[3],
                    "last_message": aes_decrypt(row[4]) if row[4] else None,
                    "last_gif": row[5],
                }
            )

        return conversations_list
    except Exception as e:
        return {"Status": False, "Error": str(e)}
    finally:
        release_database(conn, cursor, poolMessage)


from Database.Conn.message import connect_database, poolMessage
from Database.Conn.release_database import release_database

def get_history(user_id, receiver_id):
    conn = None
    cursor = None

    try:
        conn, cursor = connect_database()

        query = """
            SELECT id, sender_id, receiver_id, content, created_at
            FROM public.messages
            WHERE
                (sender_id = %s AND receiver_id = %s)
                OR
                (sender_id = %s AND receiver_id = %s)
            ORDER BY created_at ASC
        """

        cursor.execute(
            query,
            (user_id, receiver_id, receiver_id, user_id)
        )

        messages = cursor.fetchall()

        return [
            {
                "id": row[0],
                "sender_id": row[1],
                "receiver_id": row[2],
                "content": row[3],
                "created_at": row[4].isoformat() if row[4] else None
            }
            for row in messages
        ]

    except Exception as e:
        print(f"Error history: {e}")
        return []

    finally:
        release_database(conn, cursor, poolMessage)

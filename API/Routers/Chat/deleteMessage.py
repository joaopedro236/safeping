from Database.Conn.message import connect_database,poolMessage
from Database.Conn.release_database import release_database
def delete(message_id: int, userId: int):
    conn = None
    cursor = None
    try:
        conn, cursor = connect_database()

        cursor.execute("""
            DELETE FROM public.messages
            WHERE id = %s AND sender_id = %s
        """, (message_id, userId))

        deleted = cursor.rowcount
        conn.commit()

        return {"Status": deleted > 0}

    except Exception as e:
        return {"Status": False, "Error": str(e)}

    finally:
        release_database(conn, cursor, poolMessage)
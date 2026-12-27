from Database.Conn.message   import connect_database,poolMessage
from Database.Conn.release_database import release_database

def save_database(message, idSender, idRecipient):
    conn = None
    cursor = None
    try:
        conn,cursor = connect_database()
        cursor.execute("""
            INSERT INTO public.messages (sender_id, receiver_id, content)
            VALUES (%s, %s, %s)
            RETURNING id
        """, (idSender, idRecipient, message))

        message_id = cursor.fetchone()[0]
        conn.commit()

        return {"Status": True, "id": message_id}
    except Exception as e:
        return {'Status': False, 'Error': str(e)}
    finally:
        release_database(conn,cursor,poolMessage)
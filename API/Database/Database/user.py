from Database.Conn.user import connect_database


def database():
    conn = None
    cursor = None
    try:
        conn, cursor = connect_database()
        cursor.execute("""CREATE TABLE if not exists public.users (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    session_token UUID,
    image_url text,
     blocked integer[]
);""")
        conn.commit()
    except Exception:
        if conn:    
            conn.rollback()

        return {"status": False, "error": "Erro Database"}
        
    finally:
        if cursor:
            cursor.close()

        if conn:
            conn.close()
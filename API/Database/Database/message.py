from Database.Conn.message import connect_database


def database():
    conn = None
    cursor = None
    try:
        conn, cursor = connect_database()
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS public.messages (
    id SERIAL PR MARY KEY,
    sender_id INTEGER NOT NULL REFERENCES public.users(id),
    receiver_id INTEGER NOT NULL REFERENCES public.users(id),
    content TEXT NOT NULL,
    created_at TIME(0) DEFAULT (CURRENT_TIMESTAMP AT TIME ZONE 'America/Sao_Paulo')::TIME,
     gif text 
);
""")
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

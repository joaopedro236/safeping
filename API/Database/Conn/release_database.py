
from psycopg2 import OperationalError, InterfaceError


def release_database(conn, cursor, pool):
    try:
        if cursor and not cursor.closed:
            cursor.close()

    except Exception:
        pass

    finally:
        if conn:
            try:
                if conn.closed:
                    pool.putconn(conn, close=True)
                else:
                    with conn.cursor() as test_cursor:
                        test_cursor.execute("SELECT 1")

                    pool.putconn(conn)

            except (OperationalError, InterfaceError):
                try:
                    pool.putconn(conn, close=True)
                except Exception:
                    pass

            except Exception:
                try:
                    pool.putconn(conn, close=True)
                except Exception:
                    pass
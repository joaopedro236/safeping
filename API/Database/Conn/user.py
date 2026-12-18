
import os
import time
import logging

from dotenv import load_dotenv
from psycopg2.pool import ThreadedConnectionPool
from psycopg2 import OperationalError, InterfaceError

load_dotenv(encoding="utf-8")


logger = logging.getLogger(__name__)


def create_pool():
    return ThreadedConnectionPool(
        minconn=1,
        maxconn=10,
        dsn=os.getenv("DATABASE_URL"),
        connect_timeout=10,
        keepalives=1,
        keepalives_idle=30,
        keepalives_interval=10,
        keepalives_count=5
    )
    

poolUser = create_pool()


def connect_database():
    global poolUser

    for attempt in range(3):
        conn = None

        try:
            conn = poolUser.getconn()

            if conn.closed:
                poolUser.putconn(conn, close=True)
                conn = None
                continue

            with conn.cursor() as test_cursor:
                test_cursor.execute("SELECT 1")

            cursor = conn.cursor()

            return conn, cursor

        except (OperationalError, InterfaceError) as e:
            logger.warning(
                "Database connection lost (%s/3): %s",
                attempt + 1,
                e
            )

            if conn is not None:
                try:
                    poolUser.putconn(conn, close=True)
                except Exception:
                    pass

            conn = None

            if attempt == 2:
                raise Exception(
                    f"Database Error: {e}"
                ) from e

            time.sleep(0.5)

        except Exception as e:
            if conn is not None:
                try:
                    poolUser.putconn(conn, close=True)
                except Exception:
                    pass

            raise Exception(f"Database Error: {e}") from e

    raise Exception("Unable to connect to database")
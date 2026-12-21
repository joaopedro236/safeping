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


poolMessage = create_pool()


def connect_database():
    global poolMessage

    while True:
        conn = None

        try:
            conn = poolMessage.getconn()

            if conn.closed:
                poolMessage.putconn(conn, close=True)
                conn = None
                time.sleep(1)
                continue

            with conn.cursor() as test_cursor:
                test_cursor.execute("SELECT 1")

            cursor = conn.cursor()

            return conn, cursor

        except (OperationalError, InterfaceError) as e:
            logger.warning("Conexão perdida: %s", e)

            if conn is not None:
                try:
                    poolMessage.putconn(conn, close=True)
                except Exception:
                    pass

            time.sleep(1)

        except Exception as e:
            if conn is not None:
                try:
                    poolMessage.putconn(conn, close=True)
                except Exception:
                    pass

            raise Exception(f"Database Error: {e}") from e
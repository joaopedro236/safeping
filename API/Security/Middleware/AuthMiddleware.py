
import re
from fastapi import Request
from fastapi.responses import JSONResponse
from Database.Conn.user import connect_database, poolUser
from Database.Conn.release_database import release_database

PUBLIC_ROUTES = {
    ("GET", "/"),
    ("GET", "/checkuser"),
    ("POST", "/createaccount"),
    ("POST", "/createaccount/googleauth"),
    ("GET", "/docs"),
    ("GET", "/redoc"),
    ("GET", "/openapi.json"),
    ("GET", "/docs/oauth2-redirect"),
    ("GET", "/favicon.ico"),
    ('POST', '/login'),
    ('POST','/login/google')
}


def verify_session_token(token: str | None) -> bool:
    if not token:
        return False

    conn = None
    cursor = None

    try:
        conn, cursor = connect_database()
        cursor.execute(
            "SELECT id FROM users WHERE session_token = %s",
            (token,)
        )
        return cursor.fetchone() is not None

    except Exception:
        return False

    finally:
        release_database(conn, cursor, poolUser)


async def AuthMiddleware(request: Request, call_next):
    method = request.method.upper()

    if method == "OPTIONS":
        return await call_next(request)

    path = re.sub(r"/+", "/", request.url.path).rstrip("/").lower() or "/"

    if (method, path) in PUBLIC_ROUTES:
        return await call_next(request)

    token = request.cookies.get("user_session_token")

    if not verify_session_token(token):
        return JSONResponse(
            status_code=401,
            content={
                "Status": False,
                "Message": "Unauthorized"
            }
        )

    return await call_next(request)

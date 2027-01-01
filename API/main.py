from fastapi import FastAPI, Request, WebSocket
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import ORJSONResponse
from Routers.User.createAccount import router as createAccount
from Routers.User.checkUser import router as checkUser
from Routers.User.createAccoutGoogle import router as createAccountGoogle
from Routers.User.searchProfile import router as searchProfile
from Routers.User.getUser import router as getUser
from Routers.User.block import router as block
from fastapi.middleware.gzip import GZipMiddleware
from Routers.Chat.Chat import router as Chat
from Routers.Chat.conversations import router as conversations
from Routers.User.login import router as login
from Database.Database.user import database as db_user
from Database.Conn.redis import connect_redis, close_redis
from Routers.User.loginGoogle import router as loginGoogle
from Security.Middleware.AuthMiddleware import AuthMiddleware
from Security.Middleware.AuthMiddlewareWS import auth_middlewareWS

from contextlib import asynccontextmanager
from collections import defaultdict
import time
import os

from dotenv import load_dotenv

load_dotenv()


@asynccontextmanager
async def lifespan(app: FastAPI):
    db_user()
    await connect_redis()
    yield
    await close_redis()


app = FastAPI(lifespan=lifespan, default_response_class=ORJSONResponse)


raw_urls = os.getenv("FRONTEND_URLS")
origins = [u.strip() for u in raw_urls.split(",")] if raw_urls else []


app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


requests_by_ip = defaultdict(list)


@app.middleware("http")
async def rate_limit_middleware(request: Request, call_next):
    ip = request.client.host if request.client else "unknown"

    now = time.time()

    requests_by_ip[ip] = [
        t for t in requests_by_ip[ip]
        if now - t < 1
    ]

    if len(requests_by_ip[ip]) >= 30:
        return JSONResponse(
            status_code=429,
            content={"message": "Limit of 30 requests/second exceeded"}
        )

    requests_by_ip[ip].append(now)

    return await call_next(request)


class WSAuthMiddleware:
    def __init__(self, app):
        self.app = app

    async def __call__(self, scope, receive, send):
        if scope["type"] != "websocket":
            return await self.app(scope, receive, send)

        websocket = WebSocket(scope, receive, send)
        user = await auth_middlewareWS(websocket)

        if user is None:
            return

        scope["user_id"] = user

        await self.app(scope, receive, send)


app.add_middleware(GZipMiddleware, minimum_size=5000)
app.add_middleware(WSAuthMiddleware)

app.middleware("http")(AuthMiddleware)

app.include_router(createAccount)
app.include_router(createAccountGoogle)
app.include_router(checkUser)
app.include_router(searchProfile)
app.include_router(getUser)
app.include_router(Chat)
app.include_router(conversations)
app.include_router(block)
app.include_router(login)
app.include_router(loginGoogle)
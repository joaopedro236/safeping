import os

from redis.asyncio import Redis

redis_client: Redis | None = None


async def connect_redis():
    global redis_client

    redis_url = os.getenv("redis_url") or os.getenv("REDIS_URL")

    if not redis_url:
        raise RuntimeError("A variável redis_url não foi configurada")

    redis_client = Redis.from_url(redis_url, decode_responses=True)
    await redis_client.ping()


def get_redis() -> Redis:
    if redis_client is None:
        raise RuntimeError("Redis não foi inicializado")

    return redis_client


async def close_redis():
    global redis_client

    if redis_client is not None:
        await redis_client.aclose()
        redis_client = None

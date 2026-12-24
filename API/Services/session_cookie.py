from fastapi import Request, Response

SESSION_COOKIE_NAME = "user_session_token"
SESSION_MAX_AGE = 60 * 60 * 24 * 7


def _is_https(request: Request) -> bool:
    forwarded_proto = request.headers.get("x-forwarded-proto", "")
    if forwarded_proto:
        return forwarded_proto.split(",")[0].strip().lower() == "https"
    return request.url.scheme == "https"


def _session_cookie_options(request: Request, max_age: int | None = None):
    secure = _is_https(request)
    options = {
        "key": SESSION_COOKIE_NAME,
        "httponly": True,
        "samesite": "none" if secure else "lax",
        "secure": secure,
        "path": "/",
    }
    if max_age is not None:
        options["max_age"] = max_age
    return options


def set_session_cookie(
    request: Request,
    response: Response,
    session_token: str,
    max_age: int = SESSION_MAX_AGE,
):
    response.set_cookie(
        value=session_token,
        **_session_cookie_options(request, max_age),
    )


def delete_session_cookie(request: Request, response: Response):
    response.delete_cookie(**_session_cookie_options(request))

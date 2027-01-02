from http import HTTPStatus
from typing import Annotated
from uuid import uuid4

from fastapi import Depends, HTTPException, Request, Response

from ..harness.limits import get_hashed_visitor
from ..harness.schemas import Visitor
from .constants import INVALID_ADDRESS_DETAIL, VISITOR_COOKIE, VISITOR_COOKIE_SECONDS


# Reads the visitor from the cookie and the address. A new visitor gets a cookie: FastAPI adds the
# cookie of this `response` to the real one.
def get_current_visitor(request: Request, response: Response) -> Visitor:
    cookie_id = request.cookies.get(VISITOR_COOKIE)

    if not cookie_id:
        cookie_id = uuid4().hex
        response.set_cookie(
            VISITOR_COOKIE,
            cookie_id,
            max_age=VISITOR_COOKIE_SECONDS,
            httponly=True,
            samesite="lax",
            secure=request.url.scheme == "https",
        )

    # uvicorn sets this address. Behind a proxy it is the one the proxy names, if the proxy is in
    # FORWARDED_ALLOW_IPS.
    try:
        return get_hashed_visitor(cookie_id, request.client.host)
    except ValueError:
        raise HTTPException(HTTPStatus.BAD_REQUEST, INVALID_ADDRESS_DETAIL) from None


CurrentVisitor = Annotated[Visitor, Depends(get_current_visitor)]

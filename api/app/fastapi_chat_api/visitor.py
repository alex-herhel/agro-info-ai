from typing import Annotated
from uuid import uuid4

from fastapi import Depends, Request, Response

from ..harness.limits import get_visitor
from ..harness.schemas import Visitor
from .constants import VISITOR_COOKIE, VISITOR_COOKIE_SECONDS


# FastAPI adds the cookie of this `response` to the real one.
def create_visitor(request: Request, response: Response) -> Visitor:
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

    # Behind Next.js uvicorn takes this address from X-Forwarded-For. It trusts that header only
    # when the request comes from this computer: see --forwarded-allow-ips in package.json.
    return get_visitor(cookie_id, request.client.host)


CurrentVisitor = Annotated[Visitor, Depends(create_visitor)]

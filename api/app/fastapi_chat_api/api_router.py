from collections.abc import AsyncIterator

from fastapi import APIRouter, Response

from ..common.handlers import log_unexpected_error
from ..harness.chat_runner import stream_reply
from ..harness.limits import get_requests_left
from ..harness.settings import get_request_limit
from .constants import CHAT_ERROR_RESPONSES, STREAM_HEADERS
from .schemas import ChatEvent, ChatRequest, RequestLimit
from .serializers import get_chat_event
from .visitor import CurrentVisitor

router = APIRouter(tags=["chat"])


@router.get("/chat/limit")
async def get_limit(visitor: CurrentVisitor) -> RequestLimit:
    return RequestLimit(total=get_request_limit(), left=get_requests_left(visitor))


# FastAPI sends each event as one line of JSON.
@router.post("/chat", responses=CHAT_ERROR_RESPONSES)
async def stream_chat_reply(
    body: ChatRequest, visitor: CurrentVisitor, response: Response
) -> AsyncIterator[ChatEvent]:
    response.headers.update(STREAM_HEADERS)

    try:
        async for reply_part in stream_reply(body.message, body.language, body.plot, visitor):
            yield get_chat_event(body.plot, reply_part)
    # The status is already sent, so the stream just ends without a result.
    except Exception as error:
        log_unexpected_error(error)

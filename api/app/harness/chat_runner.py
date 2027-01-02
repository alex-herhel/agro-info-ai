from collections.abc import AsyncIterator

from ..common.constants import Language, StepName, WarningCode
from ..langgraph_flow.graph import stream_answer
from ..langgraph_flow.schemas import ChatReply, ReplyPart
from .errors import ChatRefusedError
from .limits import reserve_request, settle_request
from .schemas import Visitor
from .settings import check_secrets, get_anthropic_key


def check_plot(plot: list[tuple[float, float]] | None) -> None:
    if plot is None:
        raise ChatRefusedError(WarningCode.PLOT_REQUIRED)


# The way of every message. Yields each step when it starts, the pieces of the answer, then the
# whole reply.
async def stream_reply(
    message: str, language: Language, plot: list[tuple[float, float]] | None, visitor: Visitor
) -> AsyncIterator[ReplyPart]:
    # The order matters: a refused message is not counted and costs nothing.
    try:
        check_plot(plot)
        check_secrets()
        request_id = reserve_request(visitor)
    except ChatRefusedError as error:
        yield ChatReply(problem=error.code)
        return

    reply = ChatReply()
    unfinished_step = None

    try:
        async for reply_part in stream_answer(message, language, plot, get_anthropic_key()):
            # The reply so far: it arrives after each step.
            if isinstance(reply_part, ChatReply):
                reply = reply_part
                unfinished_step = None
                continue

            if isinstance(reply_part, StepName):
                unfinished_step = reply_part

            yield reply_part
    # `finally` runs also when the visitor leaves: Python then stops this function at its `await`
    # or `yield`.
    finally:
        reply.is_counted = settle_request(request_id, reply, unfinished_step)

    yield reply

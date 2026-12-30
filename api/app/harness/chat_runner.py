from collections.abc import AsyncIterator

from ..common.constants import Language, StepName, WarningCode
from ..langgraph_flow.graph import stream_answer
from .errors import ChatRefusedError
from .limits import reserve_request, settle_request
from .schemas import Reply, Visitor
from .settings import get_anthropic_key


def check_plot(plot: list[tuple[float, float]] | None) -> None:
    if plot is None:
        raise ChatRefusedError(WarningCode.PLOT_REQUIRED)


# The way of every message. Yields each step when it starts, the pieces of the answer, then the
# whole reply.
async def stream_reply(
    message: str, language: Language, plot: list[tuple[float, float]] | None, visitor: Visitor
) -> AsyncIterator[StepName | str | Reply]:
    # The order matters: a refused message is not counted and costs nothing.
    try:
        check_plot(plot)
        api_key = get_anthropic_key()
        request_id = reserve_request(visitor)
    except ChatRefusedError as error:
        yield Reply(problem=error.code)
        return

    async for reply_part in stream_answer(message, language, plot, api_key):
        if isinstance(reply_part, Reply):
            settle_request(request_id, reply_part)

        yield reply_part

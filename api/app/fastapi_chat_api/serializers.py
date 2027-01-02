from ..common.constants import StepName, WarningCode
from ..langgraph_flow.schemas import ChatReply, ReplyPart
from ..llm_connect.cost import get_total_usd
from .plot import get_is_large_plot
from .schemas import (
    Block,
    ChartBlock,
    ChatEvent,
    CostBlock,
    DeltaEvent,
    Plot,
    ResultEvent,
    StageEvent,
    TextBlock,
    WarningBlock,
)


def get_chart_blocks(reply: ChatReply) -> list[ChartBlock]:
    if reply.climate is None:
        return []

    return [
        ChartBlock(type="chart", metric=metric, series=reply.climate.metrics[metric])
        for metric in reply.charts
    ]


def get_blocks(plot: Plot | None, reply: ChatReply) -> list[Block]:
    blocks: list[Block] = get_chart_blocks(reply)

    # Without charts the reply shows no weather, so there is nothing to warn about.
    if blocks and get_is_large_plot(plot):
        blocks.append(WarningBlock(type="warning", code=WarningCode.LARGE_PLOT))

    if reply.problem:
        blocks.append(WarningBlock(type="warning", code=reply.problem))

    if reply.answer:
        years = {"from_year": reply.climate.from_year, "to_year": reply.climate.to_year}
        blocks.append(TextBlock(type="text", text=reply.answer, **years))

    if reply.cost_steps:
        total_usd = get_total_usd(reply.cost_steps)
        blocks.append(CostBlock(type="cost", steps=reply.cost_steps, total_usd=total_usd))

    return blocks


def get_chat_event(plot: Plot | None, reply_part: ReplyPart) -> ChatEvent:
    # A StepName is a string too, so it goes first.
    if isinstance(reply_part, StepName):
        return StageEvent(type="stage", stage=reply_part)

    if isinstance(reply_part, str):
        return DeltaEvent(type="delta", text=reply_part)

    blocks = get_blocks(plot, reply_part)

    return ResultEvent(type="result", blocks=blocks, is_counted=reply_part.is_counted)

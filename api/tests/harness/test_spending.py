import asyncio
from collections.abc import Callable

import pytest
from fastapi import FastAPI

from app.common.constants import Language, StepName
from app.harness.chat_runner import stream_reply
from app.harness.limits import get_hashed_visitor
from tests.constants import (
    ADDRESS,
    ANSWER_USD,
    CALL_USD,
    NEXT_MONTH,
    OFF_TOPIC_QUESTION,
    PLOT,
    QUESTION,
    TOMORROW,
)
from tests.fakes import FakeAnthropic, FakeClock, create_broken_reply, create_error_reply
from tests.helpers import Visitor, get_spent_usd

StartApp = Callable[..., FastAPI]

# While a request runs, $0.01 is held for it. So a limit of $0.01 has room for exactly one request.
ONE_REQUEST_CAP = "0.01"


def test_spending_exactly_up_to_the_limit_is_allowed(start_app: StartApp) -> None:
    visitor = Visitor(start_app(AGRO_INFO_DAILY_CAP_USD=ONE_REQUEST_CAP))

    assert visitor.ask().answer


def test_daily_limit_refuses_until_the_next_day(start_app: StartApp, clock: FakeClock) -> None:
    visitor = Visitor(start_app(AGRO_INFO_DAILY_CAP_USD=ONE_REQUEST_CAP))
    visitor.ask()

    assert visitor.ask().warnings == ["budget_reached"]

    clock.time = TOMORROW

    assert visitor.ask().answer


def test_monthly_limit_refuses_until_the_next_month(start_app: StartApp, clock: FakeClock) -> None:
    visitor = Visitor(start_app(AGRO_INFO_MONTHLY_CAP_USD=ONE_REQUEST_CAP))
    visitor.ask()

    clock.time = TOMORROW

    assert visitor.ask().warnings == ["budget_reached"]

    clock.time = NEXT_MONTH

    assert visitor.ask().answer


def test_answer_is_recorded_at_the_real_cost_of_both_calls(visitor: Visitor) -> None:
    visitor.ask()

    assert get_spent_usd() == pytest.approx(ANSWER_USD)


def test_off_topic_question_counts_and_costs_only_the_first_call(visitor: Visitor) -> None:
    reply = visitor.ask(OFF_TOPIC_QUESTION)

    assert reply.is_counted
    assert visitor.get_limit()["left"] == 2
    assert get_spent_usd() == pytest.approx(CALL_USD)


def test_question_rejected_by_anthropic_is_free_and_not_counted(
    visitor: Visitor, anthropic: FakeAnthropic
) -> None:
    anthropic.classify_reply = create_error_reply(401)

    reply = visitor.ask()

    assert not reply.is_counted
    assert visitor.get_limit()["left"] == 3
    assert get_spent_usd() == 0


def test_call_that_broke_off_is_recorded_at_the_held_price(
    visitor: Visitor, anthropic: FakeAnthropic
) -> None:
    anthropic.answer_reply = create_broken_reply()

    reply = visitor.ask()

    assert reply.is_counted
    assert get_spent_usd() == pytest.approx(0.01)


# The finished calls at their real cost, and the most that the running call can cost.
@pytest.mark.parametrize(
    ("stage", "usd"),
    [
        (StepName.CLASSIFY, 0.0025),
        (StepName.FETCH_WEATHER, CALL_USD),
        (StepName.WRITE_ANSWER, CALL_USD + 0.0045),
    ],
)
def test_visitor_who_leaves_pays_for_the_started_calls(
    visitor: Visitor, stage: StepName, usd: float
) -> None:
    async def ask_and_leave() -> None:
        person = get_hashed_visitor("made-up-cookie", ADDRESS)
        reply = stream_reply(QUESTION, Language.ENGLISH, PLOT, person)

        async for part in reply:
            if part == stage:
                break

        # The server does the same when the browser closes the connection.
        await reply.aclose()

    asyncio.run(ask_and_leave())

    assert get_spent_usd() == pytest.approx(usd)
    assert visitor.get_limit()["left"] == 2

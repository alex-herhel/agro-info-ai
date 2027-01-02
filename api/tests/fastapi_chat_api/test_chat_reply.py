from collections.abc import Callable

import httpx
import httpx2
import pytest

from tests.constants import LARGE_PLOT, OFF_TOPIC_QUESTION
from tests.fakes import (
    FakeAnthropic,
    FakeOpenMeteo,
    create_broken_reply,
    create_error_reply,
    create_model_reply,
)
from tests.helpers import Visitor


def test_full_answer_sends_stages_then_pieces_then_one_result(visitor: Visitor) -> None:
    reply = visitor.ask()
    event_types = [event["type"] for event in reply.events]

    assert reply.stages == ["classify", "fetch_weather", "write_answer"]
    assert event_types == ["stage"] * 3 + ["delta"] * len(reply.deltas) + ["result"]
    assert len(reply.deltas) > 1


def test_pieces_of_the_answer_add_up_to_the_whole_answer(visitor: Visitor) -> None:
    reply = visitor.ask()

    assert "".join(reply.deltas) == reply.answer


def test_total_cost_is_the_sum_of_both_steps(visitor: Visitor) -> None:
    cost = visitor.ask().cost

    assert [step["name"] for step in cost["steps"]] == ["classify", "write_answer"]
    assert cost["total_usd"] == pytest.approx(sum(step["usd"] for step in cost["steps"]))


def test_off_topic_question_stops_after_the_first_step(
    visitor: Visitor, open_meteo: FakeOpenMeteo
) -> None:
    reply = visitor.ask(OFF_TOPIC_QUESTION)

    assert reply.stages == ["classify"]
    assert reply.warnings == ["off_topic"]
    assert reply.charts == []
    assert open_meteo.requests == []


def test_large_plot_is_mentioned_next_to_the_charts(visitor: Visitor) -> None:
    reply = visitor.ask(plot=LARGE_PLOT)

    assert reply.charts
    assert reply.warnings == ["large_plot"]


def test_large_plot_is_not_mentioned_without_charts(visitor: Visitor) -> None:
    reply = visitor.ask(OFF_TOPIC_QUESTION, plot=LARGE_PLOT)

    assert reply.warnings == ["off_topic"]


def test_question_without_weather_is_counted_and_says_so(
    visitor: Visitor, open_meteo: FakeOpenMeteo, anthropic: FakeAnthropic
) -> None:
    open_meteo.reply = httpx.Response(500)

    reply = visitor.ask()

    assert reply.warnings == ["weather_unavailable"]
    assert reply.charts == []
    assert reply.is_counted
    assert visitor.get_limit()["left"] == 2
    assert len(anthropic.requests) == 1


@pytest.mark.parametrize(
    ("create_reply", "warning"),
    [
        pytest.param(
            lambda: create_model_reply('{"answer": "These ye', "max_tokens"),
            "ai_unavailable",
            id="cut off",
        ),
        pytest.param(lambda: create_model_reply("", "refusal"), "refused", id="refusal"),
        pytest.param(lambda: create_error_reply(529), "ai_unavailable", id="error status"),
        pytest.param(create_broken_reply, "ai_unavailable", id="broken stream"),
    ],
)
def test_failed_model_gives_a_warning_and_the_weather_charts(
    visitor: Visitor,
    anthropic: FakeAnthropic,
    create_reply: Callable[[], httpx2.Response],
    warning: str,
) -> None:
    anthropic.answer_reply = create_reply()

    reply = visitor.ask()

    assert reply.warnings == [warning]
    assert reply.answer is None
    assert len(reply.charts) == 3

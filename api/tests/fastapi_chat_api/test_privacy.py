import logging

import httpx
import pytest

from scripts.fake_chat.constants import FAKE_KEY
from tests.constants import COORDINATE_TEXTS, PLOT, QUESTION
from tests.fakes import FakeAnthropic, FakeOpenMeteo, create_error_reply
from tests.helpers import Visitor


def test_model_gets_the_message_and_the_weather_but_never_the_coordinates(
    visitor: Visitor, anthropic: FakeAnthropic
) -> None:
    visitor.ask()
    classify_body, answer_body = [request.content.decode() for request in anthropic.requests]

    assert QUESTION in classify_body
    assert QUESTION in answer_body
    # Twelve months with a mean of 10 °C, then the year.
    assert "2025: 10 10 10 10 10 10 10 10 10 10 10 10 | 10" in answer_body

    for text in COORDINATE_TEXTS:
        assert text not in classify_body
        assert text not in answer_body


def test_reply_has_no_coordinates_and_no_key(visitor: Visitor) -> None:
    reply = visitor.post({"message": QUESTION, "plot": PLOT}).text

    for text in [*COORDINATE_TEXTS, FAKE_KEY]:
        assert text not in reply


@pytest.mark.parametrize("failure", ["none", "weather", "model"])
def test_logs_have_no_message_no_coordinates_and_no_key(
    visitor: Visitor,
    anthropic: FakeAnthropic,
    open_meteo: FakeOpenMeteo,
    caplog: pytest.LogCaptureFixture,
    failure: str,
) -> None:
    caplog.set_level(logging.DEBUG)
    if failure == "weather":
        open_meteo.error = httpx.ConnectError(f"No connection for {PLOT}")
    if failure == "model":
        anthropic.answer_reply = create_error_reply(500)

    visitor.ask()

    for text in [QUESTION, *COORDINATE_TEXTS, FAKE_KEY]:
        assert text not in caplog.text


@pytest.mark.parametrize(
    "body",
    [
        pytest.param({"message": "made-up " * 1000, "plot": PLOT}, id="long message"),
        pytest.param({"message": ["made-up"], "plot": PLOT}, id="message of a wrong type"),
        pytest.param({"message": QUESTION, "plot": [["made-up", 49.6]] * 3}, id="wrong point"),
        pytest.param({"message": QUESTION, "plot": PLOT, "made-up": 1}, id="unknown field"),
        pytest.param({"message": QUESTION, "plot": PLOT, "language": "made-up"}, id="language"),
    ],
)
def test_refused_input_is_never_repeated(visitor: Visitor, body: dict) -> None:
    response = visitor.post(body)

    assert response.status_code == 422
    assert "made-up" not in response.text

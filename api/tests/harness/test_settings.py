from collections.abc import Callable

import pytest
from fastapi import FastAPI

from tests.constants import PLOT
from tests.fakes import FakeAnthropic
from tests.helpers import Visitor

StartApp = Callable[..., FastAPI]


@pytest.mark.parametrize(
    ("variable", "value"),
    [
        ("AGRO_INFO_REQUEST_LIMIT", "three"),
        ("AGRO_INFO_REQUEST_LIMIT", "-1"),
        ("AGRO_INFO_DAILY_CAP_USD", "0,5"),
        ("AGRO_INFO_MONTHLY_CAP_USD", "nan"),
        ("FORWARDED_ALLOW_IPS", "my-proxy"),
        ("FORWARDED_ALLOW_IPS", "*"),
    ],
)
def test_wrong_setting_stops_the_start_and_is_named(
    start_app: StartApp, variable: str, value: str
) -> None:
    with pytest.raises(SystemExit, match=variable):
        start_app(**{variable: value})


@pytest.mark.parametrize(
    ("variables", "plot", "warning"),
    [
        pytest.param({}, None, "plot_required", id="no plot"),
        pytest.param({"AGRO_INFO_ANTHROPIC_KEY": ""}, PLOT, "not_configured", id="no key"),
        pytest.param({"AGRO_INFO_IP_SALT": ""}, PLOT, "not_configured", id="no salt"),
        pytest.param({"AGRO_INFO_REQUEST_LIMIT": "0"}, PLOT, "no_requests_left", id="no requests"),
        pytest.param({"AGRO_INFO_DAILY_CAP_USD": "0"}, PLOT, "budget_reached", id="day is spent"),
        pytest.param(
            {"AGRO_INFO_MONTHLY_CAP_USD": "0"}, PLOT, "budget_reached", id="month is spent"
        ),
    ],
)
def test_model_is_not_called_when_the_chat_cannot_answer(
    start_app: StartApp,
    anthropic: FakeAnthropic,
    variables: dict[str, str],
    plot: list | None,
    warning: str,
) -> None:
    reply = Visitor(start_app(**variables)).ask(plot=plot)

    assert reply.warnings == [warning]
    assert not reply.is_counted
    assert anthropic.requests == []

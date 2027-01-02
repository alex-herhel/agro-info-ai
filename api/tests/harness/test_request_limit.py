from collections.abc import Callable
from concurrent.futures import ThreadPoolExecutor

import pytest
from fastapi import FastAPI

from tests.constants import ADDRESS, NEXT_MONTH, OTHER_ADDRESS
from tests.fakes import FakeAnthropic, FakeClock
from tests.helpers import Visitor

StartApp = Callable[..., FastAPI]


def test_three_requests_in_a_month_are_answered_and_the_fourth_is_refused(
    visitor: Visitor, anthropic: FakeAnthropic
) -> None:
    assert all([visitor.ask().answer for _ in range(3)])
    anthropic.requests.clear()

    reply = visitor.ask()

    assert reply.warnings == ["no_requests_left"]
    assert anthropic.requests == []


def test_new_month_gives_all_requests_again(visitor: Visitor, clock: FakeClock) -> None:
    for _ in range(3):
        visitor.ask()

    clock.time = NEXT_MONTH

    assert visitor.get_limit()["left"] == 3
    assert visitor.ask().answer


def test_new_cookie_from_the_same_address_shares_the_limit(start_app: StartApp) -> None:
    app = start_app()
    Visitor(app, ip=ADDRESS).ask()

    assert Visitor(app, ip=ADDRESS).get_limit()["left"] == 2


def test_same_cookie_from_another_address_shares_the_limit(start_app: StartApp) -> None:
    app = start_app()
    visitor = Visitor(app, ip=ADDRESS)
    visitor.ask()

    moved_visitor = Visitor(app, ip=OTHER_ADDRESS, cookies=visitor.client.cookies)

    assert moved_visitor.get_limit()["left"] == 2


@pytest.mark.parametrize(
    ("second_address", "left"),
    [
        pytest.param("2001:db8:0:1::2", 2, id="same network"),
        pytest.param("2001:db8:0:2::1", 3, id="another network"),
    ],
)
def test_ipv6_visitor_is_recognised_by_network(
    start_app: StartApp, second_address: str, left: int
) -> None:
    app = start_app()
    Visitor(app, ip="2001:db8:0:1::1").ask()

    assert Visitor(app, ip=second_address).get_limit()["left"] == left


def test_parallel_requests_cannot_pass_the_limit_together(start_app: StartApp) -> None:
    app = start_app(AGRO_INFO_REQUEST_LIMIT="1")

    with ThreadPoolExecutor(max_workers=8) as threads:
        replies = list(threads.map(lambda _: Visitor(app).ask(), range(8)))

    assert len([reply for reply in replies if reply.answer]) == 1
    assert [reply.warnings for reply in replies].count(["no_requests_left"]) == 7

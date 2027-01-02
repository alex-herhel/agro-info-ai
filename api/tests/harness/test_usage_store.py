import sqlite3
from collections.abc import Callable
from pathlib import Path

import pytest
from fastapi import FastAPI

from app.harness.limits import get_hashed_visitor
from app.harness.settings import get_usage_file
from tests.constants import ADDRESS
from tests.fakes import FakeAnthropic
from tests.helpers import Visitor

StartApp = Callable[..., FastAPI]


# A file made before the daily limit: no `day`, and one request of this month for $0.05.
@pytest.fixture
def old_usage_file() -> None:
    person = get_hashed_visitor("made-up-cookie", ADDRESS)
    connection = sqlite3.connect(get_usage_file())

    with connection:
        connection.execute(
            "CREATE TABLE requests (id INTEGER PRIMARY KEY, month TEXT NOT NULL,"
            " cookie_hash TEXT NOT NULL, ip_hash TEXT NOT NULL, usd REAL NOT NULL)"
        )
        connection.execute(
            "INSERT INTO requests (month, cookie_hash, ip_hash, usd) VALUES (?, ?, ?, ?)",
            ("2026-06", person.cookie_hash, person.ip_hash, 0.05),
        )

    connection.close()


def test_old_file_is_upgraded_and_keeps_its_requests(
    old_usage_file: None, visitor: Visitor
) -> None:
    assert visitor.ask().answer
    assert visitor.get_limit()["left"] == 1


def test_old_spending_does_not_count_for_the_day(
    old_usage_file: None, start_app: StartApp
) -> None:
    visitor = Visitor(start_app(AGRO_INFO_DAILY_CAP_USD="0.05"))

    assert visitor.ask().answer


def test_old_spending_counts_for_the_month(old_usage_file: None, start_app: StartApp) -> None:
    visitor = Visitor(start_app(AGRO_INFO_MONTHLY_CAP_USD="0.05"))

    assert visitor.ask().warnings == ["budget_reached"]


def test_nobody_gets_an_answer_when_the_counters_fail(
    start_app: StartApp, tmp_path: Path, anthropic: FakeAnthropic
) -> None:
    # A folder cannot be opened as a file of counters.
    visitor = Visitor(start_app(AGRO_INFO_USAGE_FILE=str(tmp_path)))

    assert visitor.ask().warnings == ["ai_unavailable"]
    assert anthropic.requests == []


def test_limit_is_shown_while_another_request_is_being_saved(visitor: Visitor) -> None:
    visitor.ask()
    other_connection = sqlite3.connect(get_usage_file())
    other_connection.execute("BEGIN IMMEDIATE")

    limit = visitor.get_limit()
    other_connection.close()

    assert limit == {"total": 3, "left": 2, "is_budget_reached": False}

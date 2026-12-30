import sqlite3
from collections.abc import Iterator
from contextlib import contextmanager

from .queries import (
    ADD_DAY_COLUMN,
    BEGIN_TRANSACTION,
    CREATE_REQUESTS_TABLE,
    DELETE_REQUEST,
    INSERT_REQUEST,
    SELECT_DAY_USD,
    SELECT_HAS_DAY,
    SELECT_MONTH_USD,
    SELECT_REQUEST_COUNT,
    UPDATE_REQUEST_USD,
)
from .schemas import Period, Visitor
from .settings import get_usage_file


def get_has_day(connection: sqlite3.Connection) -> bool:
    return bool(connection.execute(SELECT_HAS_DAY).fetchone()[0])


# One row is one request of a visitor and what it cost.
class UsageStore:
    def __init__(self, connection: sqlite3.Connection) -> None:
        self.connection = connection

    def get_request_count(self, visitor: Visitor, month: str) -> int:
        values = {**visitor.model_dump(), "month": month}

        return self.connection.execute(SELECT_REQUEST_COUNT, values).fetchone()[0]

    def get_month_usd(self, month: str) -> float:
        return self.connection.execute(SELECT_MONTH_USD, {"month": month}).fetchone()[0]

    def get_day_usd(self, day: str) -> float:
        # A file made before the daily limit, not upgraded yet: nothing in it belongs to a day.
        if not get_has_day(self.connection):
            return 0

        return self.connection.execute(SELECT_DAY_USD, {"day": day}).fetchone()[0]

    def insert_request(self, visitor: Visitor, period: Period, usd: float) -> int:
        values = {**visitor.model_dump(), **period.model_dump(), "usd": usd}

        return self.connection.execute(INSERT_REQUEST, values).lastrowid

    def update_request_usd(self, request_id: int, usd: float) -> None:
        self.connection.execute(UPDATE_REQUEST_USD, {"id": request_id, "usd": usd})

    def delete_request(self, request_id: int) -> None:
        self.connection.execute(DELETE_REQUEST, {"id": request_id})


# Upgrades a file made before the daily limit. Call it only under the write lock: then a second
# server waits, and sees the column when its turn comes.
def add_missing_day(connection: sqlite3.Connection) -> None:
    if not get_has_day(connection):
        connection.execute(ADD_DAY_COLUMN)


# Everything inside one `with open_usage_store()` is saved together, or not at all after an error.
# With is_read_only it takes no write lock, so reading does not wait for another request.
@contextmanager
def open_usage_store(is_read_only: bool = False) -> Iterator[UsageStore]:
    connection = sqlite3.connect(get_usage_file())

    try:
        with connection:
            if not is_read_only:
                connection.execute(BEGIN_TRANSACTION)

            # Writes only when the file is new.
            connection.execute(CREATE_REQUESTS_TABLE)

            # Reading works without the day, so only a write upgrades the file.
            if not is_read_only:
                add_missing_day(connection)

            yield UsageStore(connection)
    finally:
        connection.close()

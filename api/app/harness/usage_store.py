import sqlite3
from collections.abc import Iterator
from contextlib import contextmanager

from .queries import (
    BEGIN_TRANSACTION,
    CREATE_REQUESTS_TABLE,
    DELETE_REQUEST,
    INSERT_REQUEST,
    SELECT_MONTH_USD,
    SELECT_REQUEST_COUNT,
    UPDATE_REQUEST_USD,
)
from .schemas import Visitor
from .settings import get_usage_file


# One row is one request of a visitor and what it cost.
class UsageStore:
    def __init__(self, connection: sqlite3.Connection) -> None:
        self.connection = connection

    def get_request_count(self, visitor: Visitor) -> int:
        return self.connection.execute(SELECT_REQUEST_COUNT, visitor.model_dump()).fetchone()[0]

    def get_month_usd(self, month: str) -> float:
        return self.connection.execute(SELECT_MONTH_USD, {"month": month}).fetchone()[0]

    def insert_request(self, visitor: Visitor, month: str, usd: float) -> int:
        values = {**visitor.model_dump(), "month": month, "usd": usd}

        return self.connection.execute(INSERT_REQUEST, values).lastrowid

    def update_request_usd(self, request_id: int, usd: float) -> None:
        self.connection.execute(UPDATE_REQUEST_USD, {"id": request_id, "usd": usd})

    def delete_request(self, request_id: int) -> None:
        self.connection.execute(DELETE_REQUEST, {"id": request_id})


# Everything inside one `with open_usage_store()` is saved together, or not at all after an error.
@contextmanager
def open_usage_store() -> Iterator[UsageStore]:
    connection = sqlite3.connect(get_usage_file())

    try:
        with connection:
            connection.execute(BEGIN_TRANSACTION)
            connection.execute(CREATE_REQUESTS_TABLE)
            yield UsageStore(connection)
    finally:
        connection.close()

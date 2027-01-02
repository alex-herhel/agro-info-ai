from datetime import date

import pytest

from app.mcp_server.climate import get_last_complete_year


# A year counts as complete 7 days after its end.
@pytest.mark.parametrize(
    ("today", "year"),
    [
        (date(2025, 12, 31), 2024),
        (date(2026, 1, 1), 2024),
        (date(2026, 1, 6), 2024),
        (date(2026, 1, 7), 2025),
    ],
)
def test_year_is_complete_seven_days_after_its_end(today: date, year: int) -> None:
    assert get_last_complete_year(today) == year

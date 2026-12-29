import pytest

from app.modules.chat.services.selection import get_plot_center


def test_center_is_the_middle_of_the_bounding_box():
    points = [(30.0, 48.0), (30.1, 48.0), (30.2, 48.0), (34.0, 50.0)]

    assert get_plot_center(points) == pytest.approx((32.0, 49.0))

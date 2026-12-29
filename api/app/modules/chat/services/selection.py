from math import cos, radians

from .constants import KILOMETERS_IN_DEGREE, LARGE_PLOT_KILOMETERS


def get_middle(values: list[float]) -> float:
    return (min(values) + max(values)) / 2


def get_coordinate_lists(points: list[tuple[float, float]]) -> tuple[list[float], list[float]]:
    longitudes = [longitude for longitude, _ in points]
    latitudes = [latitude for _, latitude in points]

    return longitudes, latitudes


def get_plot_center(points: list[tuple[float, float]]) -> tuple[float, float]:
    longitudes, latitudes = get_coordinate_lists(points)

    return get_middle(longitudes), get_middle(latitudes)


def get_is_large_plot(points: list[tuple[float, float]]) -> bool:
    longitudes, latitudes = get_coordinate_lists(points)

    height = (max(latitudes) - min(latitudes)) * KILOMETERS_IN_DEGREE
    kilometers_in_longitude = KILOMETERS_IN_DEGREE * cos(radians(get_middle(latitudes)))
    width = (max(longitudes) - min(longitudes)) * kilometers_in_longitude

    return max(width, height) > LARGE_PLOT_KILOMETERS

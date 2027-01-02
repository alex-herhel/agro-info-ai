from math import cos, radians

from .constants import KILOMETERS_IN_DEGREE, LARGE_PLOT_KILOMETERS


def get_is_large_plot(points: list[tuple[float, float]]) -> bool:
    longitudes = [longitude for longitude, _ in points]
    latitudes = [latitude for _, latitude in points]
    middle_latitude = (min(latitudes) + max(latitudes)) / 2

    height = (max(latitudes) - min(latitudes)) * KILOMETERS_IN_DEGREE
    kilometers_in_longitude = KILOMETERS_IN_DEGREE * cos(radians(middle_latitude))
    width = (max(longitudes) - min(longitudes)) * kilometers_in_longitude

    return max(width, height) > LARGE_PLOT_KILOMETERS

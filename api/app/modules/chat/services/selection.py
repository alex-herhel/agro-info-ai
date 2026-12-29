def get_middle(values: list[float]) -> float:
    return (min(values) + max(values)) / 2


def get_plot_center(points: list[tuple[float, float]]) -> tuple[float, float]:
    longitudes = [longitude for longitude, _ in points]
    latitudes = [latitude for _, latitude in points]

    return get_middle(longitudes), get_middle(latitudes)

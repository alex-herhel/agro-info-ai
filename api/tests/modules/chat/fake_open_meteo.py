from datetime import date, timedelta

import httpx


def create_weather(start, end, temperature=5.0, minimum=1.0, precipitation=2.0):
    days = [start + timedelta(days=index) for index in range((end - start).days + 1)]

    return {
        "time": [day.isoformat() for day in days],
        "temperature_2m_mean": [temperature] * len(days),
        "temperature_2m_min": [minimum] * len(days),
        "precipitation_sum": [precipitation] * len(days),
    }


class FakeOpenMeteo:
    """Answers instead of the real service and remembers the requests."""

    def __init__(self):
        self.requests = []
        self.failure = None

    async def handle_request(self, request):
        self.requests.append(request)

        if isinstance(self.failure, Exception):
            raise self.failure

        if self.failure:
            return self.failure

        params = request.url.params
        start = date.fromisoformat(params["start_date"])
        end = date.fromisoformat(params["end_date"])

        return httpx.Response(200, json={"daily": create_weather(start, end)})

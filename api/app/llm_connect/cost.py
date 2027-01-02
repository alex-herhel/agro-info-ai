from .constants import TOKENS_IN_PRICE, USD_DIGITS
from .models import MODEL_PRICES
from .schemas import CostStep, PaidStep


def get_cost_step(name: PaidStep, model: str, input_tokens: int, output_tokens: int) -> CostStep:
    price = MODEL_PRICES[model]
    usd = (input_tokens * price.input + output_tokens * price.output) / TOKENS_IN_PRICE

    return CostStep(
        name=name,
        model=model,
        input_tokens=input_tokens,
        output_tokens=output_tokens,
        usd=round(usd, USD_DIGITS),
    )


def get_total_usd(steps: list[CostStep]) -> float:
    return round(sum(step.usd for step in steps), USD_DIGITS)

from pydantic import BaseModel

# Pydantic models: usage_store.py turns the first two into SQL values with model_dump().


# Only hashes: neither the cookie nor the address can be read from them.
class Visitor(BaseModel):
    cookie_hash: str
    ip_hash: str


# The time of a request in UTC, such as "2026-12" and "2026-12-30".
class Period(BaseModel):
    month: str
    day: str


# The settings that are checked when the server starts. The key and the salt are not here.
class Settings(BaseModel):
    request_limit: int
    daily_cap_usd: float
    monthly_cap_usd: float
    has_docs: bool

import math
from threading import Lock
from time import monotonic

import requests

from backend.services.providers import PROVIDER_REGISTRY

_CACHE_TTL_SECONDS = 1_800
_rate_cache: dict[tuple[str, str], tuple[float, str, float]] = {}
_cache_lock = Lock()


def get_exchange_rate(base: str, quote: str) -> tuple[float, str]:
    """Fetch a cached Frankfurter reference rate and its effective date."""
    cache_key = (base.upper(), quote.upper())
    now = monotonic()
    with _cache_lock:
        cached = _rate_cache.get(cache_key)
        if cached and now - cached[0] < _CACHE_TTL_SECONDS:
            return cached[2], cached[1]

    provider = PROVIDER_REGISTRY["frankfurter"]
    response = requests.get(
        f"{provider.base_url}/rate/{cache_key[0].lower()}/{cache_key[1].lower()}",
        headers={"User-Agent": provider.user_agent, "Accept": "application/json"},
        timeout=provider.timeout_seconds,
    )
    response.raise_for_status()
    payload = response.json()

    if not isinstance(payload, dict):
        raise ValueError("Frankfurter returned an unexpected response.")

    rate = payload.get("rate")
    rate_date = payload.get("date")
    if (
        not isinstance(rate, (int, float))
        or not math.isfinite(rate)
        or rate <= 0
        or not isinstance(rate_date, str)
        or not rate_date
    ):
        raise ValueError("Frankfurter returned an invalid exchange rate.")

    with _cache_lock:
        _rate_cache[cache_key] = (monotonic(), rate_date, float(rate))
    return float(rate), rate_date

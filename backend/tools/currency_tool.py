import logging
import math
import re

import requests
from langchain.tools import tool

from backend.services.exchange_rates import get_exchange_rate

logger = logging.getLogger(__name__)
_CURRENCY_CODE = re.compile(r"^[A-Z]{3}$")


@tool
def convert_currency(amount: float, from_currency: str, to_currency: str) -> str:
    """Convert an amount using a dated Frankfurter reference exchange rate."""
    if not math.isfinite(amount) or amount < 0:
        return "Invalid amount: enter a finite number that is zero or greater."

    base = from_currency.strip().upper()
    quote = to_currency.strip().upper()
    if not _CURRENCY_CODE.fullmatch(base) or not _CURRENCY_CODE.fullmatch(quote):
        return "Invalid currency code: use three-letter ISO currency codes."
    if base == quote:
        return f"{amount:,.2f} {base} is already in {quote}; no conversion is needed."

    try:
        rate, rate_date = get_exchange_rate(base, quote)
    except requests.HTTPError as exc:
        status_code = exc.response.status_code if exc.response is not None else None
        if status_code == 404:
            return f"No reference rate is available for {base} to {quote}."
        if status_code == 429:
            logger.warning("Frankfurter rate limit reached for %s/%s.", base, quote)
            return "The exchange-rate provider is busy. Please try again shortly."
        logger.warning(
            "Frankfurter request failed with HTTP status %s.", status_code
        )
        return "Currency conversion is temporarily unavailable. Please try again."
    except requests.RequestException as exc:
        logger.warning("Frankfurter request failed: %s", type(exc).__name__)
        return "Currency conversion is temporarily unavailable. Please try again."
    except ValueError:
        logger.exception("Frankfurter returned invalid rate data.")
        return "The exchange-rate provider returned invalid data. Please try again."

    converted = amount * rate
    return (
        f"Reference conversion: {amount:,.2f} {base} ≈ {converted:,.2f} {quote} "
        f"at the {rate_date} rate (Frankfurter). This is not a live transaction quote."
    )

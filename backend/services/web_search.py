import html
import logging
import re
from threading import BoundedSemaphore
from typing import TypedDict
from urllib.parse import urlsplit, urlunsplit

from ddgs import DDGS
from ddgs.exceptions import DDGSException

logger = logging.getLogger(__name__)

SEARCH_TIMEOUT_SECONDS = 5
MAX_SEARCH_RESULTS = 5
MAX_QUERY_LENGTH = 200
_MAX_CONCURRENT_SEARCHES = BoundedSemaphore(3)
_HTML_TAG = re.compile(r"<[^>]*>")
_CONTROL_CHARACTERS = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")


class WebSearchResult(TypedDict):
    title: str
    snippet: str
    url: str


class WebSearchUnavailable(RuntimeError):
    pass


def _clean_text(value: object, max_length: int) -> str:
    if not isinstance(value, str):
        return ""
    decoded = html.unescape(value)
    without_tags = _HTML_TAG.sub(" ", decoded)
    without_controls = _CONTROL_CHARACTERS.sub(" ", without_tags)
    return " ".join(without_controls.split())[:max_length]


def _safe_result_url(value: object) -> str | None:
    if not isinstance(value, str) or len(value) > 2_048:
        return None
    try:
        parsed = urlsplit(value.strip())
    except ValueError:
        return None

    if (
        parsed.scheme.lower() not in {"http", "https"}
        or not parsed.hostname
        or parsed.username is not None
        or parsed.password is not None
    ):
        return None

    return urlunsplit(
        (parsed.scheme.lower(), parsed.netloc, parsed.path, parsed.query, "")
    )


def search_web_results(query: str) -> list[WebSearchResult]:
    normalized_query = _clean_text(query, MAX_QUERY_LENGTH)
    if not normalized_query:
        raise ValueError("A non-empty search query is required.")

    if not _MAX_CONCURRENT_SEARCHES.acquire(blocking=False):
        raise WebSearchUnavailable("Live web search is at capacity.")

    try:
        try:
            raw_results = DDGS(timeout=SEARCH_TIMEOUT_SECONDS).text(
                normalized_query,
                max_results=MAX_SEARCH_RESULTS,
                safesearch="moderate",
            )
        except (DDGSException, TimeoutError, OSError) as exc:
            logger.warning("Live web search failed: %s", type(exc).__name__)
            raise WebSearchUnavailable(
                "Live web search is temporarily unavailable."
            ) from exc
    finally:
        _MAX_CONCURRENT_SEARCHES.release()

    if not isinstance(raw_results, list):
        logger.warning("Live web search returned an unexpected result shape.")
        raise WebSearchUnavailable("Live web search returned invalid results.")

    results: list[WebSearchResult] = []
    for item in raw_results[:MAX_SEARCH_RESULTS]:
        if not isinstance(item, dict):
            continue
        title = _clean_text(item.get("title"), 160)
        snippet = _clean_text(item.get("body"), 500)
        url = _safe_result_url(item.get("href"))
        if title and snippet and url:
            results.append({"title": title, "snippet": snippet, "url": url})
    return results

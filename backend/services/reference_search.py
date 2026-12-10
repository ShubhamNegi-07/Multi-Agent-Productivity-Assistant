import logging
from threading import BoundedSemaphore

import requests

from backend.services.providers import PROVIDER_REGISTRY

logger = logging.getLogger(__name__)
_MAX_CONCURRENT_SEARCHES = BoundedSemaphore(3)


def search_reference_articles(query: str, limit: int = 5) -> list[dict[str, str]]:
    """Search English Wikipedia and return concise, linked reference snippets."""
    provider = PROVIDER_REGISTRY["wikimedia"]
    with _MAX_CONCURRENT_SEARCHES:
        response = requests.get(
            f"{provider.base_url}/search/page",
            params={"q": query, "limit": limit},
            headers={"User-Agent": provider.user_agent, "Accept": "application/json"},
            timeout=provider.timeout_seconds,
        )
    response.raise_for_status()
    payload = response.json()

    if not isinstance(payload, dict) or not isinstance(payload.get("pages"), list):
        logger.warning("Wikimedia returned an unexpected search response.")
        raise ValueError("Wikimedia returned an unexpected search response.")

    results = []
    for page in payload["pages"]:
        if not isinstance(page, dict):
            continue
        title = page.get("title")
        key = page.get("key")
        excerpt = page.get("excerpt")
        description = page.get("description")
        if not all(isinstance(value, str) and value for value in (title, key, excerpt)):
            continue
        results.append(
            {
                "title": title,
                "key": key,
                "excerpt": excerpt,
                "description": description if isinstance(description, str) else "",
            }
        )
    return results

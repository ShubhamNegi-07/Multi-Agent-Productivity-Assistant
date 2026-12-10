import html
import logging
import re
from urllib.parse import quote

import requests
from langchain.tools import tool

from backend.services.reference_search import search_reference_articles

logger = logging.getLogger(__name__)
_HTML_TAG = re.compile(r"<[^>]*>")


@tool
def search_reference_material(query: str) -> str:
    """Find concise English Wikipedia background references for a topic."""
    query = query.strip()[:200]
    if not query:
        return "Provide a topic to search for reference material."

    try:
        pages = search_reference_articles(query)
    except requests.HTTPError as exc:
        status_code = exc.response.status_code if exc.response is not None else None
        if status_code == 429:
            retry_after = exc.response.headers.get("Retry-After", "a short while")
            return (
                "Reference search is rate-limited. Try again after "
                f"{retry_after} seconds."
            )
        logger.warning("Wikimedia search failed with HTTP status %s.", status_code)
        return "Reference search is temporarily unavailable. Please try again."
    except requests.RequestException as exc:
        logger.warning("Wikimedia search failed: %s", type(exc).__name__)
        return "Reference search is temporarily unavailable. Please try again."
    except ValueError:
        logger.exception("Wikimedia returned invalid search data.")
        return "Reference search returned invalid data. Please try again."

    if not pages:
        return f"No reference articles were found for {query!r}."

    snippets = []
    for page in pages[:5]:
        title = page["title"]
        excerpt = _HTML_TAG.sub("", html.unescape(page["excerpt"])).strip()[:400]
        description = page["description"].strip()
        page_key = quote(page["key"].replace(" ", "_"), safe="()_")
        url = f"https://en.wikipedia.org/wiki/{page_key}"
        context = f" — {description}" if description else ""
        snippets.append(f"- {title}{context}: {excerpt} Source: {url}")
    return "Wikipedia background references (verify time-sensitive claims):\n" + "\n".join(
        snippets
    )

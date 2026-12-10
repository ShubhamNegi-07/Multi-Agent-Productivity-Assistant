from dataclasses import dataclass


@dataclass(frozen=True)
class ProviderConfig:
    base_url: str
    timeout_seconds: int
    user_agent: str


PROJECT_USER_AGENT = (
    "OmniDesk/1.0 "
    "(https://github.com/ShubhamNegi-07/Multi-Agent-Productivity-Assistant)"
)

PROVIDER_REGISTRY = {
    "frankfurter": ProviderConfig(
        base_url="https://api.frankfurter.dev/v2",
        timeout_seconds=5,
        user_agent=PROJECT_USER_AGENT,
    ),
    "wikimedia": ProviderConfig(
        base_url="https://en.wikipedia.org/w/rest.php/v1",
        timeout_seconds=5,
        user_agent=PROJECT_USER_AGENT,
    ),
}

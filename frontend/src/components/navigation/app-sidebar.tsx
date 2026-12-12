import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  CirclePlus,
  LoaderCircle,
  PanelLeftClose,
  RotateCw,
  Search,
  X,
  Zap,
} from "lucide-react";

import { ApiError, getAgents, type Agent } from "@/lib/api";
import { AgentIcon, getDeskTheme } from "@/components/assistant/agent-icon";
import { OmniLogo } from "@/components/brand/OmniLogo";
import { Tooltip, TooltipProvider } from "@/components/ui/tooltip";

interface AppSidebarProps {
  activeAgentId: string;
  isCollapsed: boolean;
  onAgentChange: (agent: Agent) => void;
  onToggleCollapsed: () => void;
  onNewChat: () => void;
  isActiveDeskLoading: boolean;
  loadingByDesk: Record<string, boolean>;
  onAgentsLoaded?: (agents: Agent[]) => void;
  onAgentsError?: (message: string) => void;
  onBackToLanding?: () => void;
}

export function AppSidebar({
  activeAgentId,
  isCollapsed,
  onAgentChange,
  onToggleCollapsed,
  onNewChat,
  isActiveDeskLoading,
  loadingByDesk,
  onAgentsLoaded,
  onAgentsError,
  onBackToLanding,
}: AppSidebarProps) {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let mounted = true;

    setIsLoading(true);
    getAgents(controller.signal)
      .then((nextAgents) => {
        if (!mounted) return;
        setAgents(nextAgents);
        setError(null);
        onAgentsLoaded?.(nextAgents);
      })
      .catch((reason: unknown) => {
        if (reason instanceof DOMException && reason.name === "AbortError") return;
        if (!mounted) return;
        const message =
          reason instanceof ApiError
            ? reason.message
            : "Unable to connect to the workspace API.";
        setError(message);
        onAgentsError?.(message);
      })
      .finally(() => {
        if (mounted) setIsLoading(false);
      });

    return () => {
      mounted = false;
      controller.abort();
    };
  }, [onAgentsError, onAgentsLoaded, retryKey]);

  const filteredAgents = useMemo(
    () =>
      agents.filter((agent) =>
        agent.name.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [agents, query],
  );
  const activeTheme = getDeskTheme(activeAgentId);

  return (
    <aside
      className={[
        "flex h-dvh min-h-0 shrink-0 flex-col border-r border-[#312E2E] bg-[#151313] pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] text-[#F4F4F4] transition-[width] duration-200 ease-in-out",
        isCollapsed ? "w-16 items-center px-0" : "w-72 px-3",
      ].join(" ")}
    >
      <div className="flex min-h-0 w-full flex-1 flex-col overflow-hidden">
        <div
          className={[
            "flex w-full items-center px-2 py-3 pt-3",
            isCollapsed ? "justify-center" : "justify-between",
          ].join(" ")}
        >
          <div className={isCollapsed ? "flex items-center justify-center" : "flex min-w-0 shrink-0 items-center gap-2.5"}>
            <OmniLogo compact />
            {!isCollapsed && (
              <div>
                <p className="font-hafferVf text-sm font-bold tracking-tight text-[#F4F4F4]">OmniDesk</p>
                <p className="font-hafferMono text-[0.625rem] uppercase text-[#817F7F]">8 AI Specialists</p>
              </div>
            )}
          </div>
          {!isCollapsed && (
            <button
              aria-label="Collapse sidebar"
              className="ml-auto hidden size-11 min-w-11 shrink-0 items-center justify-center rounded-lg text-[#817F7F] transition-colors hover:bg-[#201D1D] hover:text-[#F4F4F4] lg:inline-flex"
              onClick={onToggleCollapsed}
              title="Collapse sidebar"
              type="button"
            >
              <PanelLeftClose className="size-4" />
            </button>
          )}
        </div>

        <div className="flex w-full flex-col gap-2.5 px-1 pb-1 pt-2.5">
          {onBackToLanding && !isCollapsed && (
            <button
              className="flex min-h-11 items-center gap-2 rounded-xl border border-[#312E2E] bg-[#201D1D] px-3.5 text-xs font-medium text-[#B8B8B8] transition-all hover:border-[#6840FF] hover:text-[#F4F4F4]"
              onClick={onBackToLanding}
              type="button"
            >
              <ArrowLeft className="size-3" />
              <span>Back to Landing</span>
            </button>
          )}

          <button
            className={[
              "flex min-h-11 items-center gap-2 rounded-xl text-xs font-semibold transition-all duration-200",
              activeTheme.badge,
              activeTheme.hover,
              isCollapsed ? "mx-auto size-11 min-w-11 justify-center" : "px-3.5",
            ].join(" ")}
            disabled={isActiveDeskLoading}
            onClick={onNewChat}
            title="New Conversation"
            type="button"
          >
            <CirclePlus className="size-3.5" />
            {!isCollapsed && <span>New Conversation</span>}
          </button>

          {!isCollapsed && (
            <label className="flex min-h-11 items-center gap-2 rounded-xl border border-[#312E2E] bg-[#201D1D] px-3.5 text-[#817F7F] focus-within:border-[#6840FF]">
              <Search className="size-3 shrink-0" aria-hidden="true" />
              <input
                aria-label="Search 8 desks"
                className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-[#817F7F] text-[#F4F4F4]"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search 8 desks…"
                value={query}
              />
              {query && (
                <button
                  aria-label="Clear filter"
                  className="inline-flex size-11 min-w-11 shrink-0 items-center justify-center rounded text-[#817F7F] hover:text-[#F4F4F4]"
                  onClick={() => setQuery("")}
                  type="button"
                >
                  <X className="size-3" aria-hidden="true" />
                </button>
              )}
            </label>
          )}
        </div>

        <div className="scrollbar-hidden mt-4 flex min-h-0 flex-1 flex-col justify-between overflow-y-auto py-2">
          {!isCollapsed && (
            <h2 className="mb-2 px-3 text-[0.625rem] font-semibold tracking-wider text-zinc-500 uppercase">
              SPECIALIST DESKS
            </h2>
          )}
          <TooltipProvider>
            <div className="flex flex-1 flex-col justify-between gap-2 py-1">
                {isLoading && (
                  <p className="flex items-center gap-2 px-2 py-3 text-xs text-[#817F7F]">
                    <LoaderCircle className="size-3.5 animate-spin text-[#A1FF62]" />
                    {!isCollapsed && "Loading desks…"}
                  </p>
                )}
                {error && !isCollapsed && (
                  <div className="m-1 rounded-lg border border-[#F84131]/30 bg-[#F84131]/10 p-2.5">
                    <p className="text-xs text-[#F84131]">{error}</p>
                    <button
                      className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-[0.6875rem] font-medium text-[#F4F4F4] hover:text-[#A1FF62]"
                      onClick={() => setRetryKey((current) => current + 1)}
                      type="button"
                    >
                      <RotateCw className="size-3" /> Retry
                    </button>
                  </div>
                )}
                {filteredAgents.map((agent) => {
                  const isActive = activeAgentId === agent.id;
                  const theme = getDeskTheme(agent.id);
                  const workspaceButton = (
                    <button
                      className={[
                        "group flex min-h-11 w-full flex-1 items-center justify-between gap-3 rounded-xl px-3 text-left font-sans text-[0.9375rem] leading-none tracking-tight transition-all duration-150",
                        isCollapsed ? "justify-center px-0" : "",
                        isActive
                          ? `${theme.activeRow} ${theme.hover} font-semibold`
                          : `border border-transparent font-medium text-zinc-200 ${theme.hover}`,
                      ].join(" ")}
                      key={agent.id}
                      onClick={() => onAgentChange(agent)}
                      type="button"
                    >
                      <span className={`flex size-7 shrink-0 items-center justify-center rounded-lg transition-all duration-150 ${theme.iconBadge}`}>
                        <AgentIcon agent={agent} className="size-3.5" aria-hidden="true" />
                      </span>
                      {!isCollapsed && (
                        <>
                          <span className={`min-w-0 flex-1 truncate ${isActive ? theme.text : "text-zinc-200"} ${theme.groupHoverText}`}>{agent.name.replace(" Desk", "")}</span>
                          {isActive && (
                            <Zap className={`size-3 fill-current ${theme.text}`} />
                          )}
                          {loadingByDesk[agent.id] && (
                            <span
                              aria-label={`${agent.name} is generating a response`}
                              className={`size-1.5 shrink-0 animate-pulse rounded-full ${theme.activity}`}
                              title="Generating response"
                            />
                          )}
                        </>
                      )}
                    </button>
                  );
                  return isCollapsed ? (
                    <Tooltip content={agent.name} key={agent.id}>
                      {workspaceButton}
                    </Tooltip>
                  ) : (
                    workspaceButton
                  );
                })}
            </div>
          </TooltipProvider>
        </div>
      </div>
      <div
        className={[
          "mt-auto flex w-full items-center border-t border-white/10 px-3 pt-3 pb-3 text-[0.6875rem] text-zinc-500",
          isCollapsed ? "justify-center px-0" : "gap-2",
        ].join(" ")}
        title="8 Desks Online"
      >
        <span className="size-2 shrink-0 rounded-full bg-[#84cc16]" />
        {!isCollapsed && <span>8 Desks Online</span>}
      </div>
    </aside>
  );
}

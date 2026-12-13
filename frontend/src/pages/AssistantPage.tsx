"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Bot,
  ChevronDown,
  CirclePlus,
  Loader2,
  Menu,
  PanelLeftOpen,
  RotateCw,
} from "lucide-react";

import {
  ApiError,
  sendChat,
  type Agent,
  type ChatMessage,
} from "@/lib/api";
import { AppSidebar } from "@/components/navigation/app-sidebar";
import { Composer } from "@/components/chat/composer";
import {
  MessageList,
  type DisplayMessage,
} from "@/components/chat/message-list";
import { EmptyState } from "@/components/assistant/empty-state";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { AgentIcon, getDeskTheme } from "@/components/assistant/agent-icon";
import { Sheet, SheetContent } from "@/components/ui/sheet";

function createMessageId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

const MAX_DISPLAY_MESSAGES = 50;
const MESSAGES_STORAGE_KEY = "omnidesk_messages_by_desk_v1";
const DESK_IDS = new Set([
  "weather",
  "travel",
  "finance",
  "productivity",
  "career",
  "health",
  "recipe",
  "study",
]);

type MessagesByDesk = Record<string, DisplayMessage[]>;

function isDisplayMessage(value: unknown): value is DisplayMessage {
  if (!value || typeof value !== "object") return false;
  const message = value as Record<string, unknown>;
  return (
    typeof message.id === "string" &&
    (message.role === "user" || message.role === "assistant") &&
    typeof message.content === "string" &&
    (message.agent === undefined || typeof message.agent === "string") &&
    (message.toolsUsed === undefined ||
      (Array.isArray(message.toolsUsed) &&
        message.toolsUsed.length <= 32 &&
        message.toolsUsed.every(
          (toolName) =>
            typeof toolName === "string" && toolName.length <= 100,
        ))) &&
    (message.elapsedMs === undefined ||
      (typeof message.elapsedMs === "number" &&
        Number.isFinite(message.elapsedMs) &&
        message.elapsedMs >= 0)) &&
    (message.isError === undefined || typeof message.isError === "boolean")
  );
}

function readStoredMessages(): MessagesByDesk {
  try {
    const stored = window.localStorage.getItem(MESSAGES_STORAGE_KEY);
    if (!stored) return {};
    const parsed: unknown = JSON.parse(stored);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }

    return Object.fromEntries(
      Object.entries(parsed).flatMap(([deskId, messages]) => {
        if (
          !DESK_IDS.has(deskId) ||
          !Array.isArray(messages) ||
          !messages.every(isDisplayMessage)
        ) {
          return [];
        }
        return [[deskId, messages.slice(-MAX_DISPLAY_MESSAGES)]];
      }),
    );
  } catch {
    console.warn("Unable to read saved OmniDesk conversations.");
    return {};
  }
}

function writeStoredMessages(messagesByDesk: MessagesByDesk): void {
  try {
    window.localStorage.setItem(
      MESSAGES_STORAGE_KEY,
      JSON.stringify(messagesByDesk),
    );
  } catch {
    console.warn("Unable to save OmniDesk conversations in this browser.");
  }
}

function persistDeskMessage(deskId: string, message: DisplayMessage): void {
  const stored = readStoredMessages();
  stored[deskId] = [...(stored[deskId] ?? []), message].slice(
    -MAX_DISPLAY_MESSAGES,
  );
  writeStoredMessages(stored);
}

interface AssistantPageProps {
  onBackToLanding?: () => void;
}

export function AssistantPage({ onBackToLanding }: AssistantPageProps) {
  const [activeAgent, setActiveAgent] = useState<Agent | null>(null);
  const [messagesByDesk, setMessagesByDesk] = useState<
    MessagesByDesk
  >(readStoredMessages);
  const [draft, setDraft] = useState("");
  const [loadingByDesk, setLoadingByDesk] = useState<Record<string, boolean>>(
    {},
  );
  const remember = true;
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [agentLoadError, setAgentLoadError] = useState<string | null>(null);
  const inFlightDesks = useRef(new Set<string>());
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const activeDesk = activeAgent?.id ?? "";
  const activeTheme = getDeskTheme(activeDesk);
  const currentMessages = messagesByDesk[activeDesk] ?? [];
  const isActiveDeskLoading = Boolean(loadingByDesk[activeDesk]);

  useEffect(() => {
    writeStoredMessages(messagesByDesk);
  }, [messagesByDesk]);

  useEffect(() => {
    const scrollContainer = chatScrollRef.current;
    if (!scrollContainer) return;

    const frame = window.requestAnimationFrame(() => {
      scrollContainer.scrollTo({
        top: scrollContainer.scrollHeight,
        behavior: "smooth",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [activeDesk, currentMessages.length, isActiveDeskLoading]);

  const history = useMemo<ChatMessage[]>(
    () =>
      currentMessages
        .filter((message) => !message.isError)
        .map(({ role, content, agent }) => ({ role, content, agent })),
    [currentMessages],
  );

  const handleAgentsLoaded = useCallback((agents: Agent[]) => {
    setAgentLoadError(null);
    setActiveAgent((current) => current ?? agents[0] ?? null);
  }, []);

  const handleAgentsError = useCallback((message: string) => {
    setAgentLoadError(message);
  }, []);

  const appendMessage = useCallback(
    (deskId: string, message: DisplayMessage) => {
      setMessagesByDesk((previous) => ({
        ...previous,
        [deskId]: [...(previous[deskId] ?? []), message].slice(
          -MAX_DISPLAY_MESSAGES,
        ),
      }));
      persistDeskMessage(deskId, message);
    },
    [],
  );

  const handleSendMessage = useCallback(async () => {
    const message = draft.trim();
    const targetDesk = activeDesk;
    const agent = activeAgent;

    if (
      !message ||
      !agent ||
      !targetDesk ||
      isActiveDeskLoading ||
      inFlightDesks.current.has(targetDesk)
    ) {
      return;
    }
    const priorHistory = history;
    inFlightDesks.current.add(targetDesk);
    const userMessage: DisplayMessage = {
      id: createMessageId(),
      role: "user",
      content: message,
    };

    setDraft("");
    appendMessage(targetDesk, userMessage);
    setLoadingByDesk((previous) => ({ ...previous, [targetDesk]: true }));
    const startedAt = performance.now();

    try {
      const response = await sendChat(
        {
          agent_id: agent.id,
          message,
          history: priorHistory,
          remember,
        },
      );

      const assistantMessage: DisplayMessage = {
        id: createMessageId(),
        role: "assistant",
        agent: response.agent.name,
        content: response.message,
        toolsUsed: response.tools_used,
        elapsedMs:
          response.elapsed_ms || Math.round(performance.now() - startedAt),
      };
      appendMessage(targetDesk, assistantMessage);
    } catch (reason: unknown) {
      const detail =
        reason instanceof ApiError
          ? reason.message
          : "The assistant could not complete that request. Please try again.";

      const errorMessage: DisplayMessage = {
        id: createMessageId(),
        role: "assistant",
        agent: agent.name,
        content: detail,
        elapsedMs: Math.round(performance.now() - startedAt),
        isError: true,
      };
      appendMessage(targetDesk, errorMessage);
    } finally {
      inFlightDesks.current.delete(targetDesk);
      setLoadingByDesk((previous) => ({
        ...previous,
        [targetDesk]: false,
      }));
    }
  }, [
    activeAgent,
    activeDesk,
    appendMessage,
    draft,
    history,
    isActiveDeskLoading,
    remember,
  ]);

  const handleAgentChange = useCallback(
    (agent: Agent) => {
      if (agent.id === activeAgent?.id) return;
      setDraft("");
      setActiveAgent(agent);
    },
    [activeAgent?.id],
  );

  const handleNewChat = useCallback(() => {
    if (isActiveDeskLoading || !activeDesk) return;
    setMessagesByDesk((previous) => ({
      ...previous,
      [activeDesk]: [],
    }));
    const stored = readStoredMessages();
    stored[activeDesk] = [];
    writeStoredMessages(stored);
    setDraft("");
  }, [activeDesk, isActiveDeskLoading]);

  const handlePromptSelect = useCallback((prompt: string) => {
    setDraft(prompt);
  }, []);

  const handleMobileAgentChange = useCallback((agent: Agent) => {
    handleAgentChange(agent);
    setIsMobileSidebarOpen(false);
  }, [handleAgentChange]);

  const handleMobileNewChat = useCallback(() => {
    handleNewChat();
    setIsMobileSidebarOpen(false);
  }, [handleNewChat]);

  const handleExpandSidebar = useCallback(() => {
    setIsSidebarCollapsed(false);
  }, []);

  return (
    <div className="app-bg relative flex h-dvh min-h-dvh overflow-x-hidden bg-[#151313] text-[#F4F4F4]">
      {/* Desktop Sidebar */}
      <div className={isSidebarCollapsed ? "hidden" : "hidden shrink-0 lg:block"}>
        <AppSidebar
          activeAgentId={activeAgent?.id ?? ""}
          isCollapsed={false}
          isActiveDeskLoading={isActiveDeskLoading}
          loadingByDesk={loadingByDesk}
          onAgentChange={handleAgentChange}
          onToggleCollapsed={() => setIsSidebarCollapsed((collapsed) => !collapsed)}
          onAgentsLoaded={handleAgentsLoaded}
          onAgentsError={handleAgentsError}
          onNewChat={handleNewChat}
          onBackToLanding={onBackToLanding}
        />
      </div>

      {/* Mobile and tablet drawer */}
      <Sheet open={isMobileSidebarOpen} onOpenChange={setIsMobileSidebarOpen}>
        <SheetContent>
          <AppSidebar
            activeAgentId={activeAgent?.id ?? ""}
            isCollapsed={false}
            isActiveDeskLoading={isActiveDeskLoading}
            loadingByDesk={loadingByDesk}
            onAgentChange={handleMobileAgentChange}
            onToggleCollapsed={() => setIsSidebarCollapsed((collapsed) => !collapsed)}
            onAgentsLoaded={handleAgentsLoaded}
            onAgentsError={handleAgentsError}
            onNewChat={handleMobileNewChat}
            onBackToLanding={onBackToLanding}
          />
        </SheetContent>
      </Sheet>

      <main className="relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        {/* App Bar Header */}
        <header className="flex h-auto min-h-[calc(4rem+env(safe-area-inset-top))] min-w-0 shrink-0 flex-nowrap items-center gap-2 border-b border-[#312E2E] bg-[#151313]/90 px-3 pt-[env(safe-area-inset-top)] backdrop-blur-xl sm:gap-3 sm:px-6">
          {isSidebarCollapsed && (
            <button
              aria-label="Expand sidebar"
              className="hidden size-11 min-w-11 shrink-0 items-center justify-center rounded-lg text-[#817F7F] transition-colors hover:bg-[#201D1D] hover:text-[#F4F4F4] lg:inline-flex"
              onClick={handleExpandSidebar}
              title="Expand sidebar"
              type="button"
            >
              <PanelLeftOpen className="size-4" aria-hidden="true" />
            </button>
          )}
          <button
            aria-label="Open navigation"
            aria-expanded={isMobileSidebarOpen}
            className="inline-flex size-11 min-w-11 shrink-0 items-center justify-center rounded-lg text-[#817F7F] hover:bg-[#201D1D] hover:text-[#F4F4F4] lg:hidden"
            onClick={() => setIsMobileSidebarOpen(true)}
            type="button"
          >
            <Menu className="size-4" aria-hidden="true" />
          </button>

          {onBackToLanding && (
            <button
              aria-label="Back to landing page"
              className="inline-flex size-11 min-w-11 shrink-0 items-center justify-center rounded-full border border-[#312E2E] bg-[#201D1D] text-xs text-[#817F7F] transition-colors hover:text-[#A1FF62] lg:hidden"
              onClick={onBackToLanding}
              type="button"
            >
              <ArrowLeft className="size-4" />
            </button>
          )}

          <Avatar className="size-8 rounded-lg">
            <AvatarFallback className={`rounded-lg ${activeAgent ? activeTheme.iconBadge : "border border-[#312E2E] bg-[#201D1D]"}`}>
              {activeAgent ? <AgentIcon agent={activeAgent} className="size-4" /> : <Bot className="size-4" />}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1 border-l border-[#312E2E] pl-2 sm:pl-3.5">
            <div className="flex min-w-0 items-center gap-1.5 text-base sm:gap-2 sm:text-lg">
              <span className="hidden shrink-0 text-[#817F7F] sm:inline">OmniDesk</span>
              <span className="hidden shrink-0 text-[#817F7F]/40 sm:inline">/</span>
              <span className={`min-w-0 truncate font-hafferVf font-bold ${activeAgent ? activeTheme.text : "text-[#F4F4F4]"}`}>{activeAgent?.name ?? "Workspace"}</span>
              <ChevronDown className={`size-4 shrink-0 ${activeAgent ? activeTheme.text : "text-[#817F7F]"}`} />
            </div>
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <button
              className={[
                "hidden min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all sm:inline-flex",
                activeTheme.badge,
                activeTheme.hover,
              ].join(" ")}
              disabled={isActiveDeskLoading}
              onClick={handleNewChat}
              type="button"
            >
              <CirclePlus className={`size-3 ${activeTheme.text}`} />
              New thread
            </button>
          </div>
        </header>

        {/* Chat Scroll View */}
        <div
          className="scrollbar-hidden min-h-0 flex-1 overflow-y-auto overscroll-contain pt-3 pb-36 sm:pb-40"
          ref={chatScrollRef}
        >
          {!activeAgent ? (
            <div className="mx-auto flex min-h-full max-w-md flex-col items-center justify-center px-6 text-center">
              {agentLoadError ? (
                <>
                  <div className="flex size-12 items-center justify-center rounded-2xl border border-red-500/30 bg-red-500/10 text-red-400">
                    <RotateCw className="size-5" />
                  </div>
                  <h2 className="mt-5 font-hafferVf text-lg font-bold text-[#F4F4F4]">Workspace Unavailable</h2>
                  <p className="mt-2 text-xs leading-6 text-[#817F7F]">
                    {agentLoadError} Ensure backend is running on port 8001.
                  </p>
                </>
              ) : (
                <>
                  <Loader2 className="size-5 animate-spin text-[#A1FF62]" />
                  <p className="mt-3 text-xs text-[#817F7F]">Loading agent desks…</p>
                </>
              )}
            </div>
          ) : currentMessages.length === 0 ? (
            <EmptyState
              agent={activeAgent}
              onPromptSelect={handlePromptSelect}
            />
          ) : (
            <MessageList
              activeAgent={activeAgent}
              isProcessing={isActiveDeskLoading}
              messages={currentMessages}
            />
          )}
        </div>

        {/* Floating Composer */}
        <Composer
          agent={activeAgent}
          disabled={!activeAgent || isActiveDeskLoading}
          onChange={setDraft}
          onSubmit={handleSendMessage}
          placeholder={
            activeAgent
              ? `Ask ${activeAgent.name}…`
              : "Loading assistant…"
          }
          value={draft}
        />
      </main>
    </div>
  );
}

export default AssistantPage;

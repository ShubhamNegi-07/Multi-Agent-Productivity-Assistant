"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Bot,
  Loader2,
  Menu,
  ArrowRight,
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
import { AgentIcon, getDeskTheme } from "@/components/assistant/agent-icon";
import { Sheet, SheetContent } from "@/components/ui/sheet";

function createMessageId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

const MAX_DISPLAY_MESSAGES = 50;
const MESSAGE_TTL_MS = 2 * 24 * 60 * 60 * 1000;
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

type StoredMessage = DisplayMessage & { createdAt: number };
type MessagesByDesk = Record<string, StoredMessage[]>;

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

    const now = Date.now();
    return Object.fromEntries(
      Object.entries(parsed).flatMap(([deskId, messages]) => {
        if (
          !DESK_IDS.has(deskId) ||
          !Array.isArray(messages) ||
          !messages.every(isDisplayMessage)
        ) {
          return [];
        }
        const fresh = messages.flatMap((message) => {
          const createdAt = "createdAt" in message ? message.createdAt : now;
          if (typeof createdAt !== "number" || !Number.isFinite(createdAt) ||
              createdAt < now - MESSAGE_TTL_MS) return [];
          return [{ ...message, createdAt }];
        });
        return [[deskId, fresh.slice(-MAX_DISPLAY_MESSAGES)]];
      }),
    );
  } catch {
    console.warn("Unable to read saved OmniDesk conversations.");
    return {};
  }
}

function writeStoredMessages(messagesByDesk: MessagesByDesk): void {
  try {
    const cutoff = Date.now() - MESSAGE_TTL_MS;
    window.localStorage.setItem(
      MESSAGES_STORAGE_KEY,
      JSON.stringify(Object.fromEntries(Object.entries(messagesByDesk).map(
        ([desk, messages]) => [desk, messages.filter((message) => message.createdAt >= cutoff)],
      ))),
    );
  } catch {
    console.warn("Unable to save OmniDesk conversations in this browser.");
  }
}

function updateStoredMessages(update: (stored: MessagesByDesk) => void): void {
  const commit = () => {
    const stored = readStoredMessages();
    update(stored);
    writeStoredMessages(stored);
  };
  if (navigator.locks) {
    void navigator.locks.request(MESSAGES_STORAGE_KEY, commit).catch(() => {
      console.warn("Unable to lock saved OmniDesk conversations.");
    });
  } else {
    commit();
  }
}

function persistDeskMessage(deskId: string, message: StoredMessage): void {
  updateStoredMessages((stored) => {
    stored[deskId] = [...(stored[deskId] ?? []), message].slice(-MAX_DISPLAY_MESSAGES);
  });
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
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeDrawerOnDesktop = () => {
      if (desktop.matches) setIsMobileSidebarOpen(false);
    };
    desktop.addEventListener("change", closeDrawerOnDesktop);
    return () => desktop.removeEventListener("change", closeDrawerOnDesktop);
  }, []);
  const [agentLoadError, setAgentLoadError] = useState<string | null>(null);
  const inFlightDesks = useRef(new Set<string>());
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const activeDesk = activeAgent?.id ?? "";
  const activeTheme = getDeskTheme(activeDesk);
  const currentMessages = messagesByDesk[activeDesk] ?? [];
  const isActiveDeskLoading = Boolean(loadingByDesk[activeDesk]);

  useEffect(() => {
    // Persist legacy timestamps and prune expired entries on mount.
    updateStoredMessages(() => {});
  }, []);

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

  const handleAgentsLoaded = useCallback((agents: Agent[]) => {
    setAgentLoadError(null);
    setActiveAgent((current) => current ?? agents[0] ?? null);
  }, []);

  const handleAgentsError = useCallback((message: string) => {
    setAgentLoadError(message);
  }, []);

  const appendMessage = useCallback(
    (deskId: string, message: DisplayMessage) => {
      const storedMessage = { ...message, createdAt: Date.now() };
      setMessagesByDesk((previous) => ({
        ...previous,
        [deskId]: [...(previous[deskId] ?? []), storedMessage].slice(
          -MAX_DISPLAY_MESSAGES,
        ),
      }));
      persistDeskMessage(deskId, storedMessage);
    },
    [],
  );

  const handleSendMessage = useCallback(async () => {
    const message = draft.trim();
    const targetDesk = activeDesk;
    const agent = activeAgent;

    if (
      !message ||
      message.length > 10_000 ||
      !agent ||
      !targetDesk ||
      isActiveDeskLoading ||
      inFlightDesks.current.has(targetDesk)
    ) {
      return;
    }
    const cutoff = Date.now() - MESSAGE_TTL_MS;
    const priorHistory: ChatMessage[] = currentMessages
      .filter((entry) => !entry.isError && entry.createdAt >= cutoff)
      .slice(-6)
      .map(({ role, content, agent }) => ({ role, content: content.slice(-700), agent }))
      .filter((entry) => entry.content.trim());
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
    currentMessages,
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
    updateStoredMessages((stored) => {
      stored[activeDesk] = [];
    });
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
    <div className="app-bg relative flex h-dvh min-h-dvh overflow-x-hidden bg-[#eff2fc] text-[#232037]">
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
        <header className="flex h-auto min-h-[calc(4rem+env(safe-area-inset-top))] min-w-0 shrink-0 flex-nowrap items-center gap-2 bg-transparent px-3 pt-[env(safe-area-inset-top)] sm:gap-3 sm:px-6">
          {isSidebarCollapsed && (
            <button
              aria-label="Expand sidebar"
              className="hidden size-11 min-w-11 shrink-0 items-center justify-center cursor-pointer rounded-lg bg-transparent text-[#46415a] transition-colors hover:text-[#563593] focus-visible:outline-2 focus-visible:outline-[#7763ad] lg:inline-flex"
              onClick={handleExpandSidebar}
              title="Expand sidebar"
              type="button"
            >
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          )}
          <button
            aria-label="Open navigation"
            aria-expanded={isMobileSidebarOpen}
            className="inline-flex size-11 min-w-11 shrink-0 items-center justify-center rounded-lg text-[#5d596e] hover:bg-white hover:text-[#232037] lg:hidden"
            onClick={() => setIsMobileSidebarOpen(true)}
            type="button"
          >
            <Menu className="size-4" aria-hidden="true" />
          </button>

          {onBackToLanding && (
            <button
              aria-label="Back to landing page"
              className="inline-flex size-11 min-w-11 shrink-0 items-center justify-center rounded-full border border-[#d6d8e8] bg-white text-xs text-[#5d596e] transition-colors hover:text-[#563593] lg:hidden"
              onClick={onBackToLanding}
              type="button"
            >
              <ArrowLeft className="size-4" />
            </button>
          )}

          {activeAgent ? (
            <AgentIcon agent={activeAgent} className="size-7 shrink-0" />
          ) : (
            <Bot className="size-7 shrink-0" aria-hidden="true" />
          )}

          <div className="min-w-0 flex-1">
            <div className="flex min-w-0 items-center gap-1.5 text-base sm:gap-2 sm:text-lg">
              <span className={`min-w-0 truncate font-hafferVf font-bold ${activeAgent ? activeTheme.text : "text-[#232037]"}`}>{activeAgent?.name ?? "Workspace"}</span>
            </div>
          </div>

        </header>

        {/* Chat Scroll View */}
        <div
          className="scrollbar-hidden min-h-0 flex-1 overflow-y-auto overscroll-contain pt-3 pb-4"
          ref={chatScrollRef}
        >
          {!activeAgent ? (
            <div className="mx-auto flex min-h-full max-w-md flex-col items-center justify-center px-6 text-center">
              {agentLoadError ? (
                <>
                  <div className="flex size-12 items-center justify-center rounded-2xl border border-red-500/30 bg-red-500/10 text-red-700">
                    <RotateCw className="size-5" />
                  </div>
                  <h2 className="mt-5 font-hafferVf text-lg font-bold text-[#232037]">Workspace Unavailable</h2>
                  <p className="mt-2 text-xs leading-6 text-[#5d596e]">
                    {agentLoadError} Ensure backend is running on port 8000.
                  </p>
                </>
              ) : (
                <>
                  <Loader2 className="size-5 animate-spin text-[#563593]" />
                  <p className="mt-3 text-xs text-[#5d596e]">Loading agent desks…</p>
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

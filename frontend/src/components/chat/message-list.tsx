"use client";

import { useState } from "react";
import { Check, Clipboard } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import type { Agent, ChatMessage } from "@/lib/api";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { AgentIcon, getDeskTheme } from "@/components/assistant/agent-icon";

export interface DisplayMessage extends ChatMessage {
  id: string;
  toolsUsed?: string[];
  elapsedMs?: number;
  isError?: boolean;
}

const TOOL_LABELS: Record<string, string> = {
  search_web: "Live Web Search",
  search_reference_material: "Wikipedia References",
  calculate_emi: "EMI Calculator",
  simple_interest: "Simple Interest Calculator",
  compound_interest: "Compound Interest Calculator",
  monthly_budget_split: "Budget Calculator",
  convert_currency: "Currency Rates",
  get_current_weather: "OpenWeatherMap",
  get_weather_forecast: "Weather Forecast",
  estimate_trip_budget: "Trip Budget Calculator",
  suggest_transport: "Transport Planner",
  travel_checklist: "Travel Checklist",
  best_time_to_visit: "Travel Season Guide",
  create_todo_list: "To-do Planner",
  generate_meeting_agenda: "Agenda Builder",
  draft_email: "Email Draft Tool",
  study_plan: "Study Planner",
  skill_gap_analysis: "Skills Analysis",
  draft_outreach: "Outreach Draft Tool",
  resume_checklist: "Resume Checklist",
  bmi_report: "BMI Calculator",
  calorie_targets: "Calorie Estimate",
  workout_split: "Workout Planner",
  hydration_and_sleep: "Hydration and Sleep Guide",
  scale_recipe: "Recipe Scaler",
  convert_kitchen_measure: "Kitchen Converter",
  meal_ideas_from_ingredients: "Meal Planner",
  cooking_times: "Cooking Guide",
  shopping_list: "Shopping List",
  grade_needed: "Grade Calculator",
  pomodoro_plan: "Focus Planner",
  flashcards_from_notes: "Flashcard Tool",
  spaced_repetition_schedule: "Review Scheduler",
  exam_revision_plan: "Exam Planner",
};

function safeUrlTransform(url: string): string {
  try {
    const parsed = new URL(url, window.location.href);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.href;
    }
  } catch {
    return "";
  }
  return "";
}

function getToolLabel(toolName: string): string {
  return TOOL_LABELS[toolName] ?? toolName.replace(/_/g, " ");
}

interface MessageListProps {
  messages: DisplayMessage[];
  activeAgent: Agent;
  isProcessing?: boolean;
}

export function MessageList({
  messages,
  activeAgent,
  isProcessing = false,
}: MessageListProps) {
  return (
    <div
      aria-live="polite"
      className="mx-auto flex w-full max-w-3xl flex-col space-y-5 px-3 py-4 sm:px-6"
      role="log"
    >
      {messages.map((message) =>
        message.role === "user" ? (
          <UserMessage key={message.id} message={message} />
        ) : (
          <AgentMessage
            activeAgent={activeAgent}
            key={message.id}
            message={message}
          />
        ),
      )}
      {isProcessing && <TypingIndicator agent={activeAgent} />}
    </div>
  );
}

function UserMessage({ message }: { message: DisplayMessage }) {
  return (
    <div className="flex justify-end px-1">
      <div className="max-w-[92%] break-words rounded-2xl rounded-tr-sm border border-[#d6cfee] bg-[#ebe5ff] px-4 py-3 sm:max-w-[82%] lg:max-w-3xl">
        <p className="break-words [overflow-wrap:anywhere] whitespace-pre-wrap text-sm leading-6 text-[#232037]">
          {message.content}
        </p>
      </div>
    </div>
  );
}

function AgentMessage({
  activeAgent,
  message,
}: {
  activeAgent: Agent;
  message: DisplayMessage;
}) {
  const [copied, setCopied] = useState(false);

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="group flex items-start gap-3.5">
      <AgentIcon agent={activeAgent} className="mt-0.5 size-7 shrink-0" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-hafferVf text-xs font-bold leading-5 text-[#232037]">
            {message.agent || activeAgent.name}
          </span>
          {message.isError && (
            <span className="rounded-full bg-[#F84131]/15 px-2 py-0.5 font-hafferMono text-[0.625rem] font-semibold text-[#ab2431]">Error</span>
          )}
          {message.toolsUsed && message.toolsUsed.length > 0 && (
            <div
              aria-label="Tools and sources used"
              className="flex basis-full flex-wrap gap-1.5 pt-1"
            >
              {message.toolsUsed.map((toolName) => (
                <span
                  className="inline-flex items-center rounded-full border border-[#d6d8e8] bg-[#eff2fc] px-2 py-1 text-[0.625rem] text-[#494558]"
                  key={toolName}
                  title={toolName}
                >
                  {getToolLabel(toolName)}
                </span>
              ))}
            </div>
          )}

          <Button
            aria-label={copied ? "Copied response" : "Copy response"}
            className="size-11 min-w-11 text-[#5d596e] opacity-100 transition-opacity duration-150 hover:text-[#232037] sm:opacity-0 sm:group-hover:opacity-100"
            onClick={copyMessage}
            size="icon"
            variant="ghost"
          >
            {copied ? (
              <Check className="size-3 text-[#563593]" aria-hidden="true" />
            ) : (
              <Clipboard className="size-3" aria-hidden="true" />
            )}
          </Button>
        </div>
        <div className="mt-2 max-w-[92%] break-words rounded-xl border border-[#d6d8e8] bg-white p-4 sm:max-w-[82%] lg:max-w-3xl">
          {message.isError ? (
            <p className="break-words [overflow-wrap:anywhere] whitespace-pre-wrap text-sm leading-7 text-[#ab2431]">
              {message.content}
            </p>
          ) : (
            <div className="markdown-content break-words [overflow-wrap:anywhere] text-sm leading-7 text-[#232037]/90">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                urlTransform={safeUrlTransform}
                components={{
                  a: ({ href, children }) => {
                    if (!href) return <span>{children}</span>;
                    return (
                      <a
                        href={href}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {children}
                      </a>
                    );
                  },
                  img: ({ alt }) => <span>{alt ?? ""}</span>,
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function TypingIndicator({ agent }: { agent: Agent }) {
  const theme = getDeskTheme(agent.id);
  return (
    <div className="flex items-center gap-3 px-1 text-sm text-[#5d596e]" role="status">
      <Avatar className="size-7 rounded-lg">
        <AvatarFallback className={`rounded-lg ${theme.iconBadge}`}>
          <AgentIcon agent={agent} className="size-3.5" aria-hidden="true" />
        </AvatarFallback>
      </Avatar>
      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className={`thinking-spinner size-3.5 shrink-0 rounded-full border-2 ${theme.spinner}`}
        />
        <span className="text-xs text-[#5d596e]">
          {agent.name} is executing tools…
        </span>
      </div>
    </div>
  );
}

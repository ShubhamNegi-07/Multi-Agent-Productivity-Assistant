import { useState } from "react";
import { ArrowRight, Zap } from "lucide-react";
import { getDeskTheme } from "@/components/assistant/agent-icon";

const prompts = [
  { label: "Calculate $50,000 loan EMI with 8.5% interest", desk: "Finance", id: "finance", hint: "Executes calculate_emi tool" },
  { label: "Build 5-day budget itinerary for Tokyo", desk: "Travel", id: "travel", hint: "Executes estimate_trip_budget & transport" },
  { label: "Draft sprint kickoff & retrospective meeting agenda", desk: "Planning", id: "productivity", hint: "Executes generate_meeting_agenda" },
  { label: "Scale chicken alfredo recipe to 8 servings with shopping list", desk: "Kitchen", id: "recipe", hint: "Executes scale_recipe & shopping_list" },
  { label: "Create 4-block Pomodoro exam revision plan", desk: "Study", id: "study", hint: "Executes pomodoro_plan & flashcards" },
  { label: "Software Engineer resume checklist & outreach draft", desk: "Career", id: "career", hint: "Executes resume_checklist & skill_gap" },
  { label: "Check 5-day weather conditions & clothing advice for London", desk: "Weather", id: "weather", hint: "Executes get_current_weather & forecast" },
  { label: "Calculate BMI, calorie targets & 4-day workout split", desk: "Health", id: "health", hint: "Executes bmi_report & workout_split" },
];

export function PromptStrip() {
  const [active, setActive] = useState<number | null>(null);
  const activePrompt = active === null ? null : prompts[active];
  const activeTheme = activePrompt ? getDeskTheme(activePrompt.id) : null;

  return (
    <section id="playground" className="border-y border-[#312E2E] bg-[#151313] px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <div className="flex size-6 items-center justify-center rounded-full bg-[#6840FF]/20 text-[#6840FF]">
              <Zap className="size-3.5 fill-current" />
            </div>
            <span className="font-hafferXh text-xs font-normal text-[#F4F4F4] sm:text-sm">
              Interactive Multi-Agent Playground
            </span>
            <span className="hidden text-xs text-[#817F7F] sm:inline">
              — Click any prompt to see which specialist desk handles it
            </span>
          </div>
          <span className="shrink-0 font-hafferMono text-[0.625rem] uppercase text-[#A1FF62]">
            8 Desks Connected
          </span>
        </div>

        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
          {prompts.map((prompt, i) => {
            const isSelected = active === i;
            const theme = getDeskTheme(prompt.id);
            return (
              <button
                className={`group flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-xs transition-all duration-200 sm:gap-4 sm:rounded-full sm:px-5 ${
                  isSelected
                    ? `${theme.activeRow} bg-[#201D1D]`
                    : `border-[#312E2E] bg-[#201D1D] text-[#B8B8B8] ${theme.hover}`
                }`}
                key={prompt.label}
                onClick={() => setActive(isSelected ? null : i)}
                type="button"
              >
                <span className="min-w-0 flex-1">{prompt.label}</span>
                <span className="flex shrink-0 items-center gap-2.5">
                  <span className={`rounded-full px-2 py-0.5 text-[0.625rem] font-hafferMono uppercase ${theme.badge}`}>
                    {prompt.desk} Desk
                  </span>
                  <ArrowRight className={`size-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 ${theme.text}`} />
                </span>
              </button>
            );
          })}
        </div>

        {/* Simulated routing banner */}
        {activePrompt && activeTheme && (
          <div className="mt-5 animate-osmo-up rounded-xl border border-[#312E2E] bg-[#201D1D] p-4 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className={`size-2 animate-ping rounded-full ${activeTheme.activity}`} />
                <span className="text-xs text-[#817F7F]">Routed to Desk:</span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-hafferMono uppercase ${activeTheme.badge}`}>
                  {activePrompt.desk} Desk
                </span>
                <span className="text-xs text-[#B8B8B8]">({activePrompt.hint})</span>
              </div>
              <span className="font-hafferMono text-[0.6875rem] text-[#A1FF62]">
                ✓ Validated & Ready
              </span>
            </div>
            <p className="mt-2 text-xs text-[#F4F4F4]/80">
              Query: &quot;{activePrompt.label}&quot;
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

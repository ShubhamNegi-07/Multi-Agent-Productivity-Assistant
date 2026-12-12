import { useState } from "react";
import {
  type LucideIcon,
  CheckCircle2,
  Dumbbell,
  Thermometer,
  TrendingUp,
  Utensils,
  BookOpen,
} from "lucide-react";
import {
  DeskIcon,
  getDeskTheme,
} from "@/components/assistant/agent-icon";

interface DeskConfig {
  id: string;
  name: string;
  tagline: string;
  tools: string;
  preview: React.ReactNode;
}

function FinancePreview() {
  const [amount, setAmount] = useState(60000);
  const theme = getDeskTheme("finance");
  const rate = 8.5;
  const years = 5;
  const monthlyRate = rate / 1200;
  const months = years * 12;
  const emi = (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);

  return (
    <div className="mt-3.5 space-y-2 rounded-lg bg-[#151313] p-3 border border-[#312E2E]">
      <div className="flex items-center justify-between text-[0.6875rem]">
        <span className="text-[#817F7F]">Loan: ${(amount / 1000).toFixed(0)}k @ {rate}%</span>
        <span className="font-hafferMono font-bold" style={{ color: theme.hex }}>${emi.toFixed(0)}/mo</span>
      </div>
      <input
        type="range"
        min={10000}
        max={200000}
        step={5000}
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        className="h-11 w-full cursor-pointer appearance-none rounded-full bg-transparent accent-current"
        style={{ accentColor: theme.hex }}
      />
    </div>
  );
}

function PlanningPreview() {
  const [checked, setChecked] = useState([true, false, false]);
  const theme = getDeskTheme("productivity");
  const tasks = ["Generate quarterly sprint agenda", "Draft executive update email", "Review prioritization backlog"];
  return (
    <div className="mt-3.5 space-y-2 rounded-lg bg-[#151313] p-3 border border-[#312E2E]">
      {tasks.map((task, i) => (
        <button
          key={task}
          className="flex min-h-11 w-full items-center gap-2 text-left text-[0.6875rem]"
          onClick={() => setChecked((c) => c.map((v, j) => (j === i ? !v : v)))}
          type="button"
        >
          <CheckCircle2
            className={`size-3.5 shrink-0 ${checked[i] ? "" : "text-[#4F4C4C]"}`}
            style={checked[i] ? { color: theme.hex } : undefined}
          />
          <span className={checked[i] ? "text-[#817F7F] line-through" : "text-[#F4F4F4]"}>
            {task}
          </span>
        </button>
      ))}
    </div>
  );
}

function WeatherPreview() {
  const theme = getDeskTheme("weather");
  return (
    <div className="mt-3.5 flex items-center gap-2.5 rounded-lg bg-[#151313] p-3 border border-[#312E2E]">
      <div className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 ${theme.badge}`}>
        <Thermometer className={`size-3 ${theme.text}`} />
        <span className={`font-hafferMono text-[0.6875rem] font-bold ${theme.text}`}>24°C</span>
      </div>
      <div className="flex items-center gap-1.5 text-[0.6875rem] text-[#817F7F]">
        <DeskIcon deskId="weather" className="size-4" />
        <span>Live forecast verified</span>
      </div>
    </div>
  );
}

function TravelPreview() {
  const theme = getDeskTheme("travel");
  return (
    <div className="mt-3.5 flex flex-wrap gap-1.5 rounded-lg bg-[#151313] p-3 border border-[#312E2E]">
      {["Day 1: Shibuya", "Day 2: Akihabara", "Day 3: Fuji"].map((d) => (
        <span key={d} className={`rounded-full px-2.5 py-0.5 text-[0.625rem] font-hafferMono ${theme.badge}`}>
          {d}
        </span>
      ))}
    </div>
  );
}

function SimplePreview({ icon: Icon, label, stat, deskId }: { icon: LucideIcon; label: string; stat: string; deskId: string }) {
  const theme = getDeskTheme(deskId);
  return (
    <div className="mt-3.5 flex items-center justify-between rounded-lg bg-[#151313] p-3 border border-[#312E2E]">
      <div className="flex items-center gap-2">
        <Icon className={`size-3.5 ${theme.text}`} />
        <span className="text-[0.6875rem] text-[#817F7F]">{label}</span>
      </div>
      <span className={`font-hafferMono text-[0.6875rem] font-bold ${theme.text}`}>{stat}</span>
    </div>
  );
}

const desks: DeskConfig[] = [
  {
    id: "weather",
    name: "Weather Desk",
    tagline: "Current conditions, 5-day forecasts, and weather-aware packing guides.",
    tools: "get_current_weather · get_weather_forecast",
    preview: <WeatherPreview />,
  },
  {
    id: "travel",
    name: "Travel Desk",
    tagline: "Day-by-day itineraries, flight options, transport tips, and trip budgeting.",
    tools: "estimate_trip_budget · suggest_transport · travel_checklist",
    preview: <TravelPreview />,
  },
  {
    id: "finance",
    name: "Finance Desk",
    tagline: "Exact loan EMI, simple & compound interest, and 50/30/20 monthly budget splits.",
    tools: "calculate_emi · compound_interest · monthly_budget_split",
    preview: <FinancePreview />,
  },
  {
    id: "productivity",
    name: "Planning Desk",
    tagline: "Agile meeting agendas, structured to-do lists, professional emails, and study roadmaps.",
    tools: "create_todo_list · generate_meeting_agenda · draft_email",
    preview: <PlanningPreview />,
  },
  {
    id: "career",
    name: "Career Desk",
    tagline: "Targeted skill gap analysis, recruiter outreach messages, and resume checklists.",
    tools: "skill_gap_analysis · draft_outreach · resume_checklist",
    preview: <SimplePreview icon={TrendingUp} label="Skill gap audit" stat="3 Key Gaps" deskId="career" />,
  },
  {
    id: "health",
    name: "Health Desk",
    tagline: "BMI calculations, personalized daily calorie targets, and balanced workout splits.",
    tools: "bmi_report · calorie_targets · workout_split",
    preview: <SimplePreview icon={Dumbbell} label="Hypertrophy split" stat="5 Days/Wk" deskId="health" />,
  },
  {
    id: "recipe",
    name: "Kitchen Desk",
    tagline: "Portion scaling, kitchen unit conversions, cooking times, and categorized shopping lists.",
    tools: "scale_recipe · convert_kitchen_measure · shopping_list",
    preview: <SimplePreview icon={Utensils} label="Recipe scaled" stat="8 Servings" deskId="recipe" />,
  },
  {
    id: "study",
    name: "Study Desk",
    tagline: "Exam revision schedules, Pomodoro interval plans, and note-to-flashcard generation.",
    tools: "grade_needed · pomodoro_plan · flashcards_from_notes",
    preview: <SimplePreview icon={BookOpen} label="Pomodoro blocks" stat="8 Sessions" deskId="study" />,
  },
];

export function BentoGrid() {
  return (
    <section id="desks" className="bg-[#151313] px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center sm:mb-14">
          <div className="osmo-mono-badge mb-3 inline-flex items-center gap-1.5 border border-[#312E2E] bg-[#201D1D] text-[#A1FF62]">
            Domain Specialization Matrix
          </div>
          <h2 className="fluid-section-heading font-hafferXh text-2xl font-normal tracking-tight text-[#F4F4F4] sm:text-3xl">
            Eight Focused AI Specialists
          </h2>
          <p className="fluid-body mx-auto mt-4 max-w-xl leading-relaxed text-[#B8B8B8]">
            Each desk is equipped with an isolated domain prompt and testable Python tools.
            Gemini handles natural language; Python handles the math and logic.
          </p>
        </div>

        {/* 8-Card Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {desks.map((desk) => {
            const theme = getDeskTheme(desk.id);
            return (
            <div
              className="osmo-card group relative flex min-w-0 flex-col justify-between p-5"
              key={desk.id}
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className={`flex size-10 items-center justify-center rounded-lg ${theme.iconBadge}`}>
                    <DeskIcon deskId={desk.id} className="size-7" />
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[0.6875rem] font-semibold tracking-wider uppercase ${theme.badge}`}
                  >
                    {desk.id.toUpperCase()}
                  </span>
                </div>
                <h3 className="mt-4 font-hafferVf text-base font-bold text-[#F4F4F4]">
                  {desk.name}
                </h3>
                <p className="mt-1 text-xs leading-5 text-[#817F7F]">
                  {desk.tagline}
                </p>
                <div className="mt-2 break-words [overflow-wrap:anywhere] text-[0.625rem] font-hafferMono text-[#B8B8B8]/60">
                  {desk.tools}
                </div>
              </div>

              {desk.preview}
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { type CSSProperties, useState } from "react";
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
  tools: string[];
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
    <div className="mt-3.5 rounded-lg border border-[#d6d8e8] bg-[#f5f5fc] px-3 pt-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[#46415a]">${amount.toLocaleString("en-US")} · {years} years at {rate}%</span>
        <span className="font-semibold tabular-nums" style={{ color: "var(--desk-ink)" }}>${Math.round(emi).toLocaleString("en-US")}/mo</span>
      </div>
      <input
        aria-label="Loan amount in dollars"
        type="range"
        min={10000}
        max={200000}
        step={5000}
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        className="block h-11 w-full cursor-pointer"
        style={{ accentColor: theme.hex }}
      />
    </div>
  );
}

function PlanningPreview() {
  const [checked, setChecked] = useState([false, false]);
  const tasks = ["Draft executive update email", "Review prioritization backlog"];
  return (
    <div className="mt-3.5 rounded-lg border border-[#d6d8e8] bg-[#f5f5fc] px-3 py-1">
      {tasks.map((task, i) => (
        <button
          key={task}
          aria-pressed={checked[i]}
          className="flex min-h-11 w-full items-center gap-2 text-left text-[0.6875rem]"
          onClick={() => setChecked((c) => c.map((v, j) => (j === i ? !v : v)))}
          type="button"
        >
          <CheckCircle2
            className={`size-3.5 shrink-0 ${checked[i] ? "" : "text-[#4F4C4C]"}`}
            style={checked[i] ? { color: "var(--desk-ink)" } : undefined}
          />
          <span className={checked[i] ? "text-[#565267] line-through" : "text-[#232037]"}>
            {task}
          </span>
        </button>
      ))}
    </div>
  );
}

function WeatherPreview() {
  return (
    <div className="mt-3.5 flex items-center gap-2.5 rounded-lg bg-[#f5f5fc] p-3 border border-[#d6d8e8]">
      <div className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 border border-[#d6d8e8] bg-white text-[color:var(--desk-ink)]`}>
        <Thermometer className={`size-3 text-[color:var(--desk-ink)]`} />
        <span className={`font-hafferMono text-[0.6875rem] font-bold text-[color:var(--desk-ink)]`}>24°C</span>
      </div>
      <div className="flex items-center gap-1.5 text-[0.6875rem] text-[#565267]">
        <DeskIcon deskId="weather" className="size-4" />
        <span>Sample forecast</span>
      </div>
    </div>
  );
}

function TravelPreview() {
  return (
    <div className="mt-3.5 flex flex-wrap gap-1.5 rounded-lg bg-[#f5f5fc] p-3 border border-[#d6d8e8]">
      {["Day 1: Shibuya", "Day 2: Akihabara", "Day 3: Fuji"].map((d) => (
        <span key={d} className={`rounded-full px-2.5 py-0.5 text-[0.625rem] font-hafferMono border border-[#d6d8e8] bg-white text-[color:var(--desk-ink)]`}>
          {d}
        </span>
      ))}
    </div>
  );
}

function SimplePreview({ icon: Icon, label, stat }: { icon: LucideIcon; label: string; stat: string; deskId: string }) {
  return (
    <div className="mt-3.5 flex flex-wrap gap-2 items-center justify-between rounded-lg bg-[#f5f5fc] p-3 border border-[#d6d8e8]">
      <div className="flex items-center gap-2">
        <Icon className={`size-3.5 text-[color:var(--desk-ink)]`} />
        <span className="text-[0.6875rem] text-[#565267]">{label}</span>
      </div>
      <span className={`font-hafferMono text-[0.6875rem] font-bold text-[color:var(--desk-ink)]`}>{stat}</span>
    </div>
  );
}

const desks: DeskConfig[] = [
  {
    id: "weather",
    name: "Weather Desk",
    tagline: "Check current conditions and use the five-day forecast to decide what to pack.",
    tools: ["Current weather", "Five-day forecast"],
    preview: <WeatherPreview />,
  },
  {
    id: "travel",
    name: "Travel Desk",
    tagline: "Build a daily itinerary, compare ways to get around, and estimate your trip cost.",
    tools: ["Trip budget", "Transport options", "Packing checklist"],
    preview: <TravelPreview />,
  },
  {
    id: "finance",
    name: "Finance Desk",
    tagline: "See how much a loan costs each month, compare interest, or split your budget.",
    tools: ["Loan payments", "Compound interest", "Budget split"],
    preview: <FinancePreview />,
  },
  {
    id: "productivity",
    name: "Planning Desk",
    tagline: "Turn meeting notes and deadlines into agendas, task lists, and follow-up emails.",
    tools: ["Task list", "Meeting agenda", "Email draft"],
    preview: <PlanningPreview />,
  },
  {
    id: "career",
    name: "Career Desk",
    tagline: "Compare your skills with a target role and tailor your résumé and recruiter outreach.",
    tools: ["Skill gaps", "Recruiter outreach", "Résumé checklist"],
    preview: <SimplePreview icon={TrendingUp} label="Skill gap audit" stat="3 gaps" deskId="career" />,
  },
  {
    id: "health",
    name: "Health Desk",
    tagline: "Estimate daily calorie needs and organize workouts across the week.",
    tools: ["BMI report", "Calorie target", "Workout split"],
    preview: <SimplePreview icon={Dumbbell} label="Hypertrophy split" stat="5 days/week" deskId="health" />,
  },
  {
    id: "recipe",
    name: "Kitchen Desk",
    tagline: "Adjust a recipe for your guest count, convert measurements, and build a shopping list.",
    tools: ["Recipe scaling", "Unit conversion", "Shopping list"],
    preview: <SimplePreview icon={Utensils} label="Recipe scaled" stat="8 servings" deskId="recipe" />,
  },
  {
    id: "study",
    name: "Study Desk",
    tagline: "Plan revision sessions, calculate the grade you need, and turn notes into flashcards.",
    tools: ["Grade calculator", "Study timer", "Flashcards"],
    preview: <SimplePreview icon={BookOpen} label="Pomodoro blocks" stat="8 sessions" deskId="study" />,
  },
];

export function BentoGrid() {
  return (
    <section id="desks" className="bg-[#f5f5fc] px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center sm:mb-14">
          <h2 className="fluid-section-heading font-hafferXh text-2xl font-normal tracking-tight text-[#232037] sm:text-3xl">
            Eight specialist desks
          </h2>
          <p className="fluid-body mx-auto mt-4 max-w-xl leading-relaxed text-[#46415a]">
            Choose a desk for your task. Gemini interprets your question, and each desk uses its own Python tools to calculate, plan, or look up an answer.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-12">
          {desks.map((desk) => {
            const theme = getDeskTheme(desk.id);
            return (
            <div
              id={`desk-${desk.id}`}
              className="desk-tile scroll-mt-24 relative isolate min-w-0 self-start overflow-hidden rounded-3xl border p-5 sm:p-6 lg:col-span-4 lg:first:col-span-8 lg:[&:nth-child(4)]:col-span-8 lg:[&:nth-child(n+5)]:col-span-6 xl:[&:nth-child(n+5)]:col-span-3"
              style={{ "--desk-color": theme.hex } as CSSProperties}
              onPointerMove={(event) => {
                if (event.pointerType === "touch") return;
                const tile = event.currentTarget;
                const bounds = tile.getBoundingClientRect();
                tile.style.setProperty("--spot-x", (event.clientX - bounds.left) + "px");
                tile.style.setProperty("--spot-y", (event.clientY - bounds.top) + "px");
              }}
              key={desk.id}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-hafferVf text-2xl font-medium tracking-tight text-[#232037]">
                    {desk.name}
                  </h3>
                  <DeskIcon deskId={desk.id} className="size-7 shrink-0" />
                </div>
                <p className="mt-2 max-w-prose text-sm leading-6 text-[#46415a]">
                  {desk.tagline}
                </p>
                <ul aria-label={desk.name + " tools"} className="mt-4 flex flex-wrap gap-1.5">
                  {desk.tools.map((tool) => (
                    <li key={tool} className="rounded-md border border-[#d6d8e8] px-2 py-1 text-xs leading-4 text-[#46415a]">
                      {tool}
                    </li>
                  ))}
                </ul>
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

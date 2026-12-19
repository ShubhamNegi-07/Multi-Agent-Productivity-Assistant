import { type CSSProperties, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import {
  DeskIcon,
  getDeskTheme,
} from "@/components/assistant/agent-icon";

interface DeskConfig {
  id: string;
  name: string;
  tagline: string;
  preview?: React.ReactNode;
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
    <div className="mt-4">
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
    <div className="mt-3">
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

const desks: DeskConfig[] = [
  {
    id: "weather",
    name: "Weather Desk",
    tagline: "Check current conditions and the five-day forecast.",
  },
  {
    id: "travel",
    name: "Travel Desk",
    tagline: "Plan routes, daily stops, and trip costs.",
  },
  {
    id: "finance",
    name: "Finance Desk",
    tagline: "Estimate loan payments and compare interest.",
    preview: <FinancePreview />,
  },
  {
    id: "productivity",
    name: "Planning Desk",
    tagline: "Turn meeting notes into agendas and follow-ups.",
    preview: <PlanningPreview />,
  },
  {
    id: "career",
    name: "Career Desk",
    tagline: "Find skill gaps and tailor your resume.",
  },
  {
    id: "health",
    name: "Health Desk",
    tagline: "Set calorie goals and plan weekly workouts.",
  },
  {
    id: "recipe",
    name: "Kitchen Desk",
    tagline: "Scale recipes and build a shopping list.",
  },
  {
    id: "study",
    name: "Study Desk",
    tagline: "Make flashcards and calculate your target grade.",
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
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-12">
          {desks.map((desk) => {
            const theme = getDeskTheme(desk.id);
            return (
            <div
              id={`desk-${desk.id}`}
              className="desk-tile scroll-mt-24 relative isolate min-w-0 overflow-hidden rounded-3xl p-5 sm:p-6 lg:col-span-4 lg:first:col-span-8 lg:[&:nth-child(4)]:col-span-8 lg:[&:nth-child(n+5)]:col-span-6 xl:[&:nth-child(n+5)]:col-span-3"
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

import { ArrowUpRight } from "lucide-react";
import type { Agent } from "@/lib/api";
import { AgentIcon } from "@/components/assistant/agent-icon";

interface EmptyStateProps {
  agent: Agent;
  onPromptSelect: (prompt: string) => void;
}

const deskCopy: Record<string, {
  intro: string;
  prompts: Array<{ label: string; description: string; prompt: string }>;
}> = {
  weather: {
    intro: "Get instant live conditions, 5-day weather forecasts, and clothing packing advice.",
    prompts: [
      {
        label: "Live weather & AQI in New Delhi",
        description: "Check current temp, humidity, and rain chances today.",
        prompt: "What is the current weather, humidity, and rain forecast in New Delhi today?",
      },
      {
        label: "7-day London vs. Tokyo forecast",
        description: "Compare daily highs, lows, and precipitation next week.",
        prompt: "Compare the 7-day weather forecast and precipitation chances between London and Tokyo.",
      },
      {
        label: "Manali December winter packing list",
        description: "Get layer-by-layer clothing advice for sub-zero temps.",
        prompt: "Build a winter packing checklist for a 5-day trip to Manali in December based on expected temperatures.",
      },
    ],
  },
  travel: {
    intro: "Plan comprehensive day-by-day itineraries, estimate budgets, and suggest transit routes.",
    prompts: [
      {
        label: "5-day Kyoto & Osaka itinerary",
        description: "Day-by-day temples, food spots, and Shinkansen transit.",
        prompt: "Plan a 5-day itinerary for Kyoto and Osaka including top temples, local street food, and train transit.",
      },
      {
        label: "Goa trip budget under ₹25,000",
        description: "Break down flights, beach stays, scooter rental, and food.",
        prompt: "Estimate a 4-day Goa trip budget under ₹25,000 per person covering flights, stay, scooter rental, and meals.",
      },
      {
        label: "Schengen tourist visa & flight prep",
        description: "Checklist of documents, insurance, and booking timeline.",
        prompt: "Give me a complete document and travel prep checklist for a 10-day Europe trip across Paris and Amsterdam.",
      },
    ],
  },
  finance: {
    intro: "Run exact loan calculations, compound interest comparisons, and 50/30/20 budget splits.",
    prompts: [
      {
        label: "₹45L home loan EMI at 8.5%",
        description: "Calculate monthly EMI, total interest, and 20-yr schedule.",
        prompt: "Calculate the monthly EMI and total interest payable on a ₹45,00,000 home loan at 8.5% annual interest for 20 years.",
      },
      {
        label: "₹15,000/mo SIP growth over 10 yrs",
        description: "Project compound returns at 12% expected annual rate.",
        prompt: "Calculate the future value of a ₹15,000 monthly SIP invested for 10 years at a 12% expected annual return.",
      },
      {
        label: "50/30/20 split on ₹1.2L salary",
        description: "Allocate needs, wants, emergency fund, and index investments.",
        prompt: "Create a 50/30/20 monthly budget breakdown for a ₹1,20,000 in-hand monthly salary with savings targets.",
      },
    ],
  },
  productivity: {
    intro: "Organize open tasks into action plans, draft agendas, and compose emails.",
    prompts: [
      {
        label: "2-week MVP sprint roadmap",
        description: "Break down milestones, API tasks, and QA testing.",
        prompt: "Draft a 2-week agile sprint plan for launching a full-stack web MVP from backend APIs to deployment.",
      },
      {
        label: "Client project delay follow-up email",
        description: "Write a clear, professional status update with new ETA.",
        prompt: "Draft a professional email updating a client on a 3-day feature delay with root cause and revised delivery timeline.",
      },
      {
        label: "Eisenhower matrix for 8 tasks",
        description: "Prioritize urgent product bugs vs. deep-work features.",
        prompt: "Organize my daily workflow using an Eisenhower priority matrix for balancing production bug fixes, feature builds, and code reviews.",
      },
    ],
  },
  career: {
    intro: "Compare your skills with a role, tailor your resume, or draft a message to a recruiter.",
    prompts: [
      {
        label: "Full-Stack React/Node skill audit",
        description: "Spot missing system design, Docker, and cloud skills.",
        prompt: "Run a skill gap audit for a Full-Stack Developer targeting product startups with React, TypeScript, Node.js, and AWS.",
      },
      {
        label: "Cold DM to engineering manager",
        description: "Write a concise referral outreach message with project links.",
        prompt: "Write a high-converting LinkedIn cold outreach message to an Engineering Manager for a Full-Stack Software Engineer role.",
      },
      {
        label: "ATS resume bullets for AI project",
        description: "Rewrite project impact with strong metrics and action verbs.",
        prompt: "Rewrite my multi-agent AI web app experience into 3 high-impact, ATS-friendly resume bullet points with measurable metrics.",
      },
    ],
  },
  health: {
    intro: "Calculate precise body mass index, daily calorie targets, and balanced weekly workout splits.",
    prompts: [
      {
        label: "BMI & macros for 72kg, 5'10\"",
        description: "Compute TDEE, daily protein target, and lean bulk calories.",
        prompt: "Calculate BMI, maintenance calories (TDEE), and daily protein/carb/fat macros for a 22-year-old male, 72 kg, 178 cm, moderately active.",
      },
      {
        label: "4-day Upper/Lower gym split",
        description: "Structured compound lifts, sets, reps, and progressive overload.",
        prompt: "Build a 4-day Upper/Lower hypertrophy workout split with sets, rep ranges, and rest intervals.",
      },
      {
        label: "15-min desk mobility & posture fix",
        description: "Quick stretch routine for tight hip flexors and shoulders.",
        prompt: "Create a 15-minute daily mobility and stretching routine to fix rounded shoulders and lower back stiffness from sitting.",
      },
    ],
  },
  recipe: {
    intro: "Scale ingredients for any party size, convert kitchen measurements, and generate grocery lists.",
    prompts: [
      {
        label: "Scale Matar Paneer for 8 guests",
        description: "Adjust spices, paneer weight, and gravy quantities.",
        prompt: "Scale a restaurant-style Matar Paneer recipe to 8 servings with exact gram/tablespoon measurements and a categorized grocery list.",
      },
      {
        label: "Grams to cups baking conversions",
        description: "Convert flour, butter, sugar, and milk accurately.",
        prompt: "Convert 250g all-purpose flour, 120g unsalted butter, and 180ml milk into US cups and tablespoons.",
      },
      {
        label: "High-protein 20-min paneer bowl",
        description: "Quick post-workout meal under 600 kcal with 40g protein.",
        prompt: "Give me a 20-minute high-protein paneer and quinoa bowl recipe under 600 calories with macros.",
      },
    ],
  },
  study: {
    intro: "Compute target exam grades needed, generate Pomodoro focus blocks, and turn notes into flashcards.",
    prompts: [
      {
        label: "Marks needed on final for 8.5 CGPA",
        description: "Calculate exact end-sem exam score required from internals.",
        prompt: "Calculate the exact final exam score I need to hit 85% overall if I scored 36/40 in internals (40% weightage) and the final has 60% weightage.",
      },
      {
        label: "4-hour DSA & System Design block",
        description: "25/5 Pomodoro schedule for graphs, DP, and mock problems.",
        prompt: "Create a 4-hour Pomodoro study schedule (25 min focus / 5 min break) to revise Dynamic Programming and Graph algorithms.",
      },
      {
        label: "Active-recall flashcards on OS locks",
        description: "Turn mutexes, semaphores, and deadlocks into Q&A cards.",
        prompt: "Generate 8 active-recall Q&A flashcards covering Operating System mutexes, semaphores, and deadlock prevention.",
      },
    ],
  },
};

export function EmptyState({
  agent,
  onPromptSelect,
}: EmptyStateProps) {
  const copy = deskCopy[agent.id] ?? {
    intro: agent.tagline,
    prompts: [
      {
        label: "Describe your goal",
        description: "Add the details and constraints you want help with.",
        prompt: `Help me with this ${agent.name.toLowerCase()} request: `,
      },
      {
        label: "Create a step-by-step plan",
        description: "Turn a specific outcome into clear next actions.",
        prompt: `Create a step-by-step plan for this ${agent.name.toLowerCase()} goal: `,
      },
      {
        label: "Review a decision",
        description: "Compare options using the details that matter to you.",
        prompt: `Help me evaluate this ${agent.name.toLowerCase()} decision: `,
      },
    ],
  };
  return (
    <section aria-labelledby="desk-welcome" className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 sm:py-12">
      <div className="flex flex-col items-center text-center">
        <AgentIcon agent={agent} className="size-14 sm:size-16" aria-hidden="true" />
        <h2 id="desk-welcome" className="mt-3 text-2xl font-medium tracking-tight text-[#232037] sm:text-3xl">
          What would you like to work on?
        </h2>
        <p className="mt-2 max-w-lg text-sm leading-6 text-[#565267]">{copy.intro}</p>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {copy.prompts.map(({ label, description, prompt }) => (
          <button
            key={label}
            type="button"
            onClick={() => onPromptSelect(prompt)}
            className="group rounded-2xl border border-[#d6d8e8] bg-white/80 p-4 text-left transition-colors hover:border-[#b3a1db] hover:bg-white"
          >
            <span className="flex items-start justify-between gap-2 text-sm font-semibold leading-5 text-[#302c42]">
              {label}
              <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-[#74579e]" />
            </span>
            <span className="mt-2 block text-xs leading-5 text-[#565267]">{description}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

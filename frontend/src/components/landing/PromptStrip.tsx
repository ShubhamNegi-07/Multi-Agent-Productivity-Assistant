import { useState } from "react";
import { Zap } from "lucide-react";
import { DeskIcon, getDeskTheme } from "@/components/assistant/agent-icon";

const prompts = [
  { desk: "Finance", id: "finance" },
  { desk: "Travel", id: "travel" },
  { desk: "Planning", id: "productivity" },
  { desk: "Kitchen", id: "recipe" },
  { desk: "Study", id: "study" },
  { desk: "Career", id: "career" },
  { desk: "Weather", id: "weather" },
  { desk: "Health", id: "health" },
];

export function PromptStrip() {
  const [active, setActive] = useState<number | null>(null);
  const activePrompt = active === null ? null : prompts[active];

  return (
    <section id="playground" aria-label="Prompt routing" className="border-y border-[#d6d8e8] bg-[#f5f5fc] px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-[2rem_minmax(0,1fr)_2rem] auto-rows-[15rem] sm:auto-rows-[20rem]">
        {[0, 1, 2].map((column) => column === 1 ? (
          <div key={column} className="relative h-full">
            <svg aria-hidden="true" className="h-full w-full" viewBox="0 0 200 160" preserveAspectRatio="none" fill="none">
              {prompts.map((prompt, index) => {
                const left = index < 4;
                const y = 20 + (index % 4) * 40;
                const path = 'M100 80 C' + (left ? '56 80 48 ' : '144 80 152 ') + y + ' ' + (left ? 0 : 200) + ' ' + y;
                return (
                  <g key={prompt.id}>
                    <path d={path} stroke={active === index ? getDeskTheme(prompt.id).hex : "#49434d"} />
                    <path
                      className="routing-beam"
                      d={path}
                      pathLength="100"
                      stroke={active === index ? "white" : getDeskTheme(prompt.id).hex}
                      strokeWidth="3"
                      vectorEffect="non-scaling-stroke"
                      strokeLinecap="round"
                      opacity={active === null || active === index ? 1 : 0.35}
                      style={{ animationDelay: `-${index * 0.67}s`, animationDirection: left ? "reverse" : "normal" }}
                    />
                  </g>
                );
              })}
            </svg>
            <div className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border border-[#7763ad] bg-[#302640]">
              <Zap aria-hidden="true" className="size-5 text-[#c1a8ff]" />
            </div>
          </div>
        ) : (
          <div key={column} className="grid h-full grid-rows-4 items-center">
            {prompts.slice(column === 0 ? 0 : 4, column === 0 ? 4 : 8).map((prompt, row) => (
              <button type="button" key={prompt.id} aria-label={prompt.desk + " Desk"} aria-pressed={activePrompt?.id === prompt.id} onClick={() => setActive(activePrompt?.id === prompt.id ? null : row + (column === 0 ? 0 : 4))} className="rounded focus-visible:outline focus-visible:outline-lime-300">
                <DeskIcon deskId={prompt.id} className={activePrompt && activePrompt.id !== prompt.id ? "size-8 opacity-50" : "size-8"} />
              </button>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

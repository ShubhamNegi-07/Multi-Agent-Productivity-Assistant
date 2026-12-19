import { Zap } from "lucide-react";

import { DeskIcon } from "@/components/assistant/agent-icon";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(165deg,#a8d8ee_0%,#dad8ff_45%,#fff0df_82%)] px-4 pb-16 pt-[calc(5rem+env(safe-area-inset-top))] sm:px-6 sm:pt-[calc(6.5rem+env(safe-area-inset-top))]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-24 -z-10 mx-auto hidden h-80 max-w-7xl lg:block">
        <DeskIcon deskId="weather" className="absolute left-[6%] top-8 size-20 -rotate-12" />
        <DeskIcon deskId="study" className="absolute bottom-16 left-[17%] size-12 rotate-6" />
        <DeskIcon deskId="travel" className="absolute right-[7%] top-20 size-16 rotate-12" />
      </div>
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="font-hafferXh font-medium leading-[0.98] tracking-[-0.06em] text-[#232037]" style={{ fontSize: "clamp(3rem, 6.5vw, 5.5rem)" }}>
          One workspace<br />Eight specialists
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-[#46415a] sm:text-lg">
          Plan a trip, work through a budget, or prepare for an exam. Choose a specialist and start with a question.
        </p>
      </div>

      {/* Featured Live Preview Mockup */}
      <div className="relative mx-auto mt-5 w-full max-w-4xl sm:mt-6">
        <DeskIcon deskId="finance" className="pointer-events-none absolute -right-1 -top-7 z-20 size-12 rotate-6 sm:-right-5 sm:-top-12 sm:size-20" />
        <div className="osmo-card max-w-full p-2 shadow-2xl backdrop-blur-xl sm:p-3">
          <div className="overflow-hidden rounded-lg border border-[#d6d8e8] bg-[#f5f5fc]">
            {/* Inner App Preview Grid */}
            <div className="flex">
              {/* Sidebar */}
              <div className="hidden w-40 shrink-0 border-r border-[#d6d8e8] bg-[#edf2fc] p-3 sm:block">
                <div className="mb-2 px-2 pt-1 font-hafferMono text-[0.625rem] uppercase tracking-wider text-[#59556b]">
                  Domain Specialists
                </div>
                {[
                  { name: "Weather Desk", color: "#6840FF" },
                  { name: "Travel Desk", color: "#A1FF62" },
                  { name: "Finance Desk", color: "#A1FF62", active: true },
                  { name: "Planning Desk", color: "#B8B8B8" },
                  { name: "Career Desk", color: "#6840FF" },
                  { name: "Health Desk", color: "#A1FF62" },
                  { name: "Kitchen Desk", color: "#F84131" },
                  { name: "Study Desk", color: "#B8B8B8" },
                ].map((item) => (
                  <div
                    className={`mb-1 flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs transition-colors ${
                      item.active
                        ? "bg-[#ffffff] font-medium text-[#5735a4] border border-[#d6d8e8]"
                        : "text-[#59556b]"
                    }`}
                    key={item.name}
                  >
                    <span className="size-1.5 rounded-full" style={{ backgroundColor: item.color }} />
                    {item.name}
                  </div>
                ))}
              </div>

              {/* Chat View */}
              <div className="flex min-w-0 flex-1 flex-col justify-between p-3 sm:p-6">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-[#d6d8e8] bg-[#ffffff] px-3 py-1 text-xs text-[#5735a4] font-hafferMono">
                      ⚡ Finance Specialist Desk
                    </span>
                  </div>

                  <div className="ml-auto max-w-[80%] rounded-xl bg-[#ebe5ff] border border-[#d6d8e8] px-4 py-2.5 text-xs text-[#232037]">
                    Calculate monthly EMI for a $60,000 auto loan at 8.25% interest over 5 years.
                  </div>

                  <div className="max-w-[95%] rounded-xl bg-[#ffffff] border border-[#d6d8e8] p-4 text-xs text-[#232037]">
                    <div className="grid min-w-0 grid-cols-2 gap-2 rounded-lg border border-[#d6d8e8] bg-[#f5f5fc] p-2 sm:gap-3 sm:p-3">
                      <div>
                        <span className="text-[0.625rem] text-[#59556b] uppercase tracking-wider">Monthly Payment</span>
                        <p className="font-hafferMono text-base font-bold text-[#5735a4] mt-0.5">$1,223.78</p>
                      </div>
                      <div>
                        <span className="text-[0.625rem] text-[#59556b] uppercase tracking-wider">Total Interest</span>
                        <p className="font-hafferMono text-base font-bold text-[#232037] mt-0.5">$13,426.51</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-full border border-[#d6d8e8] bg-[#ffffff] px-4 py-2.5 text-xs text-[#59556b]">
                  <span>Ask any calculation, travel plan, recipe, or agenda…</span>
                  <div className="flex size-6 items-center justify-center rounded-full bg-[#6840FF] text-[#232037]">
                    <Zap className="size-3 fill-current text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

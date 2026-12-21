import { ArrowUp } from "lucide-react";

import { DeskIcon } from "@/components/assistant/agent-icon";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(165deg,#a8d8ee_0%,#dad8ff_45%,#fff0df_82%)] px-4 pb-6 sm:pb-14 pt-[calc(5rem+env(safe-area-inset-top))] sm:px-6 sm:pt-[calc(6rem+env(safe-area-inset-top))]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-24 -z-10 mx-auto hidden h-80 max-w-7xl lg:block">
        <DeskIcon deskId="weather" className="absolute left-[6%] top-8 size-20 -rotate-12" />
        <DeskIcon deskId="study" className="absolute bottom-16 left-[17%] size-12 rotate-6" />
        <DeskIcon deskId="travel" className="absolute right-[7%] top-20 size-16 rotate-12" />
      </div>
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="font-hafferXh font-medium leading-[0.98] tracking-[-0.06em] text-[#232037]" style={{ fontSize: "clamp(2.875rem, 6.25vw, 5.25rem)" }}>
          One workspace<br />Eight specialists
        </h1>
        <p className="mx-auto mt-3 max-w-lg sm:mt-5 text-base leading-relaxed text-[#46415a] sm:text-lg">
          Plan a trip, work through a budget, or prepare for an exam. Choose a specialist and start with a question.
        </p>
      </div>

      {/* Featured Live Preview Mockup */}
      <div className="relative mx-auto mt-5 w-full max-w-4xl">
        <DeskIcon deskId="finance" className="pointer-events-none absolute -right-1 -top-7 z-20 size-12 rotate-6 sm:-right-5 sm:-top-12 sm:size-20" />
        <div className="osmo-card max-w-full p-2 shadow-2xl backdrop-blur-xl sm:p-3">
          <div className="overflow-hidden rounded-lg border border-[#d6d8e8] bg-[#f5f5fc]">
            {/* Inner App Preview Grid */}
            <div className="flex">
              {/* Sidebar */}
              <div className="hidden w-40 shrink-0 border-r border-[#d6d8e8] bg-[#edf2fc] p-3 sm:block">
                <div className="mb-2 px-2 pt-1 font-hafferMono text-[0.625rem] uppercase tracking-wider text-[#59556b]">
                  Specialist desks
                </div>
                {[
                  { name: "Weather Desk", id: "weather" },
                  { name: "Travel Desk", id: "travel" },
                  { name: "Finance Desk", id: "finance", active: true },
                  { name: "Planning Desk", id: "productivity" },
                  { name: "Career Desk", id: "career" },
                  { name: "Health Desk", id: "health" },
                  { name: "Kitchen Desk", id: "recipe" },
                  { name: "Study Desk", id: "study" },
                ].map((item) => (
                  <div
                    className={`mb-1 flex items-center gap-2 rounded-xl px-2.5 py-[0.3125rem] text-xs transition-colors ${
                      item.active
                        ? "bg-emerald-100 font-semibold text-emerald-900"
                        : "text-[#59556b]"
                    }`}
                    key={item.name}
                  >
                    <DeskIcon deskId={item.id} className="size-5 shrink-0" />
                    {item.name}
                  </div>
                ))}
              </div>

              {/* Chat View */}
              <div className="flex min-w-0 flex-1 flex-col justify-between p-3 sm:p-6">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-hafferVf text-base font-semibold text-[#232037]"><DeskIcon deskId="finance" className="size-7" />Finance Desk</div>
                  </div>

                  <div className="ml-auto max-w-[94%] sm:max-w-[80%] rounded-2xl rounded-br-md bg-[#ebe5ff] px-4 py-2.5 text-xs text-[#232037]">
                    Calculate monthly EMI for a $60,000 auto loan at 8.25% interest over 5 years.
                  </div>

                  <div className="max-w-[95%] rounded-2xl bg-gradient-to-br from-emerald-50 to-white border border-emerald-100 p-4 text-xs text-[#232037]">
                    <div className="grid min-w-0 grid-cols-2 gap-4">
                      <div>
                        <span className="text-[0.625rem] text-[#59556b] uppercase tracking-wider">Monthly Payment</span>
                        <p className="font-hafferMono text-base font-bold text-emerald-800 mt-0.5">$1,223.78</p>
                      </div>
                      <div>
                        <span className="text-[0.625rem] text-[#59556b] uppercase tracking-wider">Total Interest</span>
                        <p className="font-hafferMono text-base font-bold text-[#232037] mt-0.5">$13,426.51</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-full border border-[#d6d8e8] bg-[#ffffff] px-4 py-2.5 text-xs text-[#59556b]">
                  <span>Ask Finance Desk…</span>
                  <div className="flex size-6 items-center justify-center rounded-full bg-[#563593] text-white">
                    <ArrowUp className="size-4" />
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

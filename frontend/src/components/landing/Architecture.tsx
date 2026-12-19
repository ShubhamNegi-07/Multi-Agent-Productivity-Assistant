import { DeskIcon } from "@/components/assistant/agent-icon";

const steps = [
  {
    step: "01",
    title: "Domain Prompt Routing",
    description:
      "Choose the desk that fits your task and enter your question.",
    deskId: "productivity",
    badge: "FastAPI Orchestrator",
  },
  {
    step: "02",
    title: "Deterministic Tool Execution",
    description:
      "Each desk has Python tools for tasks such as calculating payments, retrieving a forecast, or building a checklist.",
    deskId: "finance",
    badge: "Python Tools",
  },
  {
    step: "03",
    title: "Gemini Reasoning & Synthesis",
    description:
      "Google Gemini synthesizes the tool outputs into a clear, grounded, and actionable response, maintaining session history and user preferences.",
    deskId: "study",
    badge: "Google Gemini",
  },
  {
    step: "04",
    title: "Structured Output Delivery",
    description:
      "Outputs are formatted with latency metrics, copy actions, and interactive card states for immediate productivity.",
    deskId: "career",
    badge: "OmniDesk UI",
  },
];

export function Architecture() {
  return (
    <section id="architecture" className="border-t border-[#d6d8e8] bg-[#f5f5fc] px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center sm:mb-14">
          <h2 className="fluid-section-heading font-hafferXh text-2xl font-normal tracking-tight text-[#232037] sm:text-3xl">
            How the desks work
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {steps.map((item) => (
            <div
              className="osmo-card flex flex-col justify-between p-6"
              key={item.step}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-hafferMono text-2xl font-bold text-[#232037]">
                    {item.step}
                  </span>
                  <DeskIcon deskId={item.deskId} className="size-8" />
                </div>

                <div className="mt-4">
                  <span className="font-hafferMono text-[0.625rem] uppercase text-[#59556b] tracking-wider">
                    {item.badge}
                  </span>
                  <h3 className="mt-1 font-hafferVf text-base font-bold text-[#232037]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-[#46415a]">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

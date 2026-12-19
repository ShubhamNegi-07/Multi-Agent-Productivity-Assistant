import { useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";
import { OmniLogo } from "@/components/brand/OmniLogo";

interface FooterProps {
  onLaunchApp: () => void;
}

function FooterWordmark() {
  const field = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = field.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.classList.add("in-view");
        observer.disconnect();
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="footer-wordmark" aria-hidden="true" ref={field}
      onPointerMove={(event) => {
        if (event.pointerType === "touch") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = event.clientX - bounds.left;
        for (const letter of event.currentTarget.querySelectorAll("i")) {
          const distance = Math.abs(x - letter.offsetLeft - letter.offsetWidth / 2);
          letter.style.setProperty("--lift", -18 * Math.max(0, 1 - distance / (bounds.width * 0.21)) + "px");
        }
      }}
      onPointerLeave={(event) => {
        for (const letter of event.currentTarget.querySelectorAll("i")) letter.style.removeProperty("--lift");
      }}
      onPointerDown={(event) => {
        if (event.pointerType !== "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const x = event.clientX - event.currentTarget.getBoundingClientRect().left;
        for (const letter of event.currentTarget.querySelectorAll("i")) {
          letter.animate([{ transform: "translateY(0)" }, { transform: "translateY(-10px)" }, { transform: "translateY(0)" }], {
            duration: 360, delay: Math.abs(x - letter.offsetLeft - letter.offsetWidth / 2) * 0.4,
          });
        }
      }}
    >
      {Array.from("OmniDesk", (letter, index) => (
        <span key={index} style={{ animationDelay: index * 45 + "ms" }}><i>{letter}</i></span>
      ))}
    </div>
  );
}

export function Footer({ onLaunchApp }: FooterProps) {
  return (
    <footer id="footer" className="border-t border-[#d6d8e8] bg-[linear-gradient(145deg,#dceef9,#ece7fa_56%,#fff0df)] text-[#46415a]">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-6 sm:px-6 sm:pt-12 sm:pb-8 lg:px-8">
        <div className="grid grid-cols-2 items-start gap-6 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:gap-x-12">
          <div className="col-span-2 flex flex-col sm:col-span-1">
            <OmniLogo />
            <p className="fluid-body mt-4 max-w-sm leading-relaxed text-[#565267]">
              Eight specialist desks for everyday tasks, from planning a trip to balancing a budget.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold text-[#232037]">Product</h2>
            <ul className="space-y-0 text-sm text-[#46415a]">
              <li>
                <a className="inline-flex min-h-11 items-center transition-colors hover:text-[#5735a4]" href="#playground">
                  Desk routing diagram
                </a>
              </li>
              <li>
                <a className="inline-flex min-h-11 items-center transition-colors hover:text-[#5735a4]" href="#architecture">
                  How It Works
                </a>
              </li>
              <li>
                <a className="inline-flex min-h-11 items-center transition-colors hover:text-[#5735a4]" href="#desks">
                  Specialist desks
                </a>
              </li>
              <li>
                <button
                  className="min-h-11 transition-colors hover:text-[#5735a4]"
                  onClick={onLaunchApp}
                  type="button"
                >
                  Open Workspace
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold text-[#232037]">Connect</h2>
            <ul className="space-y-0 text-sm text-[#46415a]">
              <li>
                <a
                  className="inline-flex min-h-11 items-center transition-colors hover:text-[#5735a4]"
                  href="https://github.com/ShubhamNegi-07"
                  rel="noreferrer"
                  target="_blank"
                >
                  GitHub ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <FooterWordmark />
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#d6d8e8] pt-6 text-sm text-zinc-500 sm:flex-row">
          <span className="font-medium">© 2026 OmniDesk.</span>
          <button
            className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-[#565267] transition-colors hover:bg-white/50 hover:text-[#5735a4]"
            onClick={() =>
              document
                .getElementById("landing-page")
                ?.scrollTo({ top: 0, behavior: "smooth" })
            }
            type="button"
          >
            Back to top <ArrowUp className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

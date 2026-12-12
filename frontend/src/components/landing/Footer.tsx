import { ArrowRight, ArrowUp, Zap } from "lucide-react";
import { OmniLogo } from "@/components/brand/OmniLogo";

interface FooterProps {
  onLaunchApp: () => void;
}

export function CtaBanner({ onLaunchApp }: FooterProps) {
  return (
    <section className="bg-[#151313] px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="osmo-card relative overflow-hidden px-4 py-10 text-center sm:px-14 sm:py-18">
          {/* Ambient Glow */}
          <div className="pointer-events-none absolute inset-0 flex justify-center">
            <div className="h-full w-full rounded-2xl bg-[radial-gradient(ellipse_at_center,rgba(104,64,255,0.18),transparent_70%)]" />
          </div>

          <div className="relative z-10">
            <div className="osmo-mono-badge mx-auto mb-4 inline-flex items-center gap-1.5 border border-[#312E2E] bg-[#151313] text-[#A1FF62]">
              Start Working With Clarity
            </div>
            <h2 className="fluid-section-heading font-hafferXh text-2xl font-normal tracking-tight text-[#F4F4F4] sm:text-3xl">
              Supercharge Your Workflow With OmniDesk
            </h2>
            <p className="fluid-body mx-auto mt-4 max-w-lg leading-relaxed text-[#B8B8B8]">
              Eight dedicated specialists for finance, travel, planning, career, health, kitchen,
              and study. Powered by verified Python tools and Google Gemini reasoning.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button
                className="btn-osmo-purple min-h-11 w-full px-5 py-3.5 text-base sm:w-auto sm:px-8"
                onClick={onLaunchApp}
                type="button"
              >
                <Zap className="size-4 fill-current text-[#A1FF62]" />
                Bring your work into focus
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ onLaunchApp }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#0f0f0f] text-zinc-300">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-8 sm:px-6 sm:pt-16 sm:pb-10 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col sm:col-span-2 lg:col-span-1">
            <OmniLogo />
            <p className="fluid-body mt-4 max-w-sm leading-relaxed text-zinc-400">
              Multi-agent AI workspace routing your tasks across 8 domain-specialized desks for
              finance, travel, planning, career, and study.
            </p>
            <div className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs">
              <span className="size-2 animate-pulse rounded-full bg-[#84cc16]" />
              <span className="text-zinc-200">All Systems Operational</span>
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold text-white">Specialist Desks</h2>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li>
                <a className="inline-flex min-h-11 items-center transition-colors hover:text-[#84cc16]" href="#desks">
                  Weather &amp; Travel
                </a>
              </li>
              <li>
                <a className="inline-flex min-h-11 items-center transition-colors hover:text-[#84cc16]" href="#desks">
                  Finance &amp; Planning
                </a>
              </li>
              <li>
                <a className="inline-flex min-h-11 items-center transition-colors hover:text-[#84cc16]" href="#desks">
                  Career &amp; Study
                </a>
              </li>
              <li>
                <a className="inline-flex min-h-11 items-center transition-colors hover:text-[#84cc16]" href="#desks">
                  Health &amp; Kitchen
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold text-white">Product</h2>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li>
                <a className="inline-flex min-h-11 items-center transition-colors hover:text-[#84cc16]" href="#playground">
                  Interactive Playground
                </a>
              </li>
              <li>
                <a className="inline-flex min-h-11 items-center transition-colors hover:text-[#84cc16]" href="#architecture">
                  How It Works
                </a>
              </li>
              <li>
                <a className="inline-flex min-h-11 items-center transition-colors hover:text-[#84cc16]" href="#architecture">
                  Architecture
                </a>
              </li>
              <li>
                <button
                  className="min-h-11 transition-colors hover:text-[#84cc16]"
                  onClick={onLaunchApp}
                  type="button"
                >
                  Open Workspace
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold text-white">Connect</h2>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li>
                <a
                  className="inline-flex min-h-11 items-center transition-colors hover:text-[#84cc16]"
                  href="https://github.com/ShubhamNegi-07"
                  rel="noreferrer"
                  target="_blank"
                >
                  GitHub ↗
                </a>
              </li>
              <li>
                <a className="inline-flex min-h-11 items-center transition-colors hover:text-[#84cc16]" href="/docs">
                  API Documentation ↗
                </a>
              </li>
              <li>
                <button
                  className="min-h-11 transition-colors hover:text-[#84cc16]"
                  onClick={onLaunchApp}
                  type="button"
                >
                  Open Workspace
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row">
          <span>© 2026 OmniDesk.</span>
          <button
            className="inline-flex min-h-11 items-center gap-1.5 text-zinc-400 transition-colors hover:text-[#84cc16]"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            type="button"
          >
            Back to top <ArrowUp className="size-3" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

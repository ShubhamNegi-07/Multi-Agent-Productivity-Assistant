import { useState } from "react";
import {
  ChevronDown,
  Menu,
  X,
  Zap,
} from "lucide-react";
import { OmniLogo } from "@/components/brand/OmniLogo";
import { DeskIcon } from "@/components/assistant/agent-icon";

interface NavbarProps {
  onLaunchApp: () => void;
}

const deskLinks = [
  { name: "Weather Desk", id: "weather", desc: "Live conditions & forecasts" },
  { name: "Travel Desk", id: "travel", desc: "Itineraries & trip budgets" },
  { name: "Finance Desk", id: "finance", desc: "EMI, loans & budget splits" },
  { name: "Planning Desk", id: "productivity", desc: "Agendas & structured todos" },
  { name: "Career Desk", id: "career", desc: "Skill gaps & outreach" },
  { name: "Health Desk", id: "health", desc: "Calories, workouts & BMI" },
  { name: "Kitchen Desk", id: "recipe", desc: "Recipe scaling & shopping lists" },
  { name: "Study Desk", id: "study", desc: "Pomodoros & exam schedules" },
];

export function Navbar({ onLaunchApp }: NavbarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDesksOpen, setIsDesksOpen] = useState(false);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 bg-transparent text-[#232037] pt-[env(safe-area-inset-top)] font-hafferXh">
      <div className="mx-auto flex h-16 max-w-7xl sm:h-20 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <button className="min-h-11 min-w-11 shrink-0 cursor-pointer [&_span]:text-[#232037]" onClick={onLaunchApp} type="button" aria-label="Open OmniDesk">
          <OmniLogo />
        </button>

        {/* Desktop Navigation */}
        <div className="hidden min-w-0 items-center gap-2 lg:flex">
          <div className="relative" onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setIsDesksOpen(false); }}>
            <button
              className="flex min-h-11 items-center gap-1.5 rounded-full px-3 py-2 text-sm text-[#302c42] transition-colors hover:bg-white/45 hover:text-[#201b36]"
              onClick={() => setIsDesksOpen(!isDesksOpen)}
              aria-expanded={isDesksOpen}
              type="button"
            >
              8 Specialist Desks <ChevronDown className="size-3 text-[#565267]" />
            </button>
            {isDesksOpen && (
              <div className="absolute left-0 top-full mt-2 max-h-[calc(100dvh-5rem-env(safe-area-inset-top))] w-64 space-y-2 overflow-y-auto rounded-xl border border-[#30234d]/15 bg-[#f7f7ff] p-2 shadow-2xl backdrop-blur-xl animate-osmo-up">
                {deskLinks.map((desk) => (
                  <a
                    className="flex min-h-11 flex-col justify-center rounded-lg px-3 py-2 transition-colors hover:bg-violet-100"
                    href={`#desk-${desk.id}`}
                    onClick={() => setIsDesksOpen(false)}
                    key={desk.id}
                  >
                    <div className="flex items-center gap-2">
                      <DeskIcon deskId={desk.id} className="size-5 shrink-0" />
                      <span className="font-hafferXh text-sm font-semibold text-[#232037]">{desk.name}</span>
                    </div>
                    <span className="pl-3.5 text-[0.625rem] text-[#565267]">{desk.desc}</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            className="inline-flex min-h-11 items-center rounded-full px-3 py-2 text-sm text-[#302c42] transition-colors hover:bg-white/45 hover:text-[#201b36]"
            href="#architecture"
          >
            How It Works
          </a>
          <a
            className="inline-flex min-h-11 items-center rounded-full px-3 py-2 text-sm text-[#302c42] transition-colors hover:bg-white/45 hover:text-[#201b36]"
            href="#desks"
          >
            Specialists
          </a>
        </div>

        {/* Action Buttons */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <button
            className="inline-flex items-center gap-2 rounded-full bg-[#252137] text-white hover:bg-[#403659] min-h-11 text-sm py-2 px-6"
            onClick={onLaunchApp}
            type="button"
          >
            <Zap className="size-3.5 fill-current text-[#A1FF62]" />
            Open OmniDesk
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="inline-flex size-11 min-w-11 shrink-0 items-center justify-center rounded-full text-[#232037] hover:bg-white/60 lg:hidden"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          type="button"
          aria-expanded={isMobileOpen}
          aria-label="Toggle menu"
        >
          {isMobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="max-h-[calc(100dvh-5rem-env(safe-area-inset-top))] overflow-y-auto border-t border-[#30234d]/15 bg-[#f0f3ff] px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-4 backdrop-blur-2xl lg:hidden">
          <div className="space-y-2">
            {deskLinks.map((desk) => (
              <a
                className="flex min-h-11 items-center rounded-lg px-3 py-2 text-sm text-[#302c42] hover:bg-violet-100"
                href={`#desk-${desk.id}`}
                key={desk.id}
                onClick={() => setIsMobileOpen(false)}
              >
                <span className="flex items-center gap-2">
                  <DeskIcon deskId={desk.id} className="size-5 shrink-0" />
                  {desk.name}
                </span>
              </a>
            ))}
          </div>
          <div className="mt-5 flex flex-col gap-2.5 border-t border-[#30234d]/15 pt-5">
            <button
              className="inline-flex items-center gap-2 rounded-full bg-[#252137] text-white hover:bg-[#403659] min-h-11 w-full justify-center"
              onClick={() => { setIsMobileOpen(false); onLaunchApp(); }}
              type="button"
            >
              <Zap className="size-3.5 fill-current text-[#A1FF62]" />
              Enter workspace
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

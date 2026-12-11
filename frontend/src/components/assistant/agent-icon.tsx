import type { ReactElement, SVGProps } from "react";

import type { Agent } from "@/lib/api";

type DeskIconProps = SVGProps<SVGSVGElement>;
type DeskIconComponent = (props: DeskIconProps) => ReactElement;

const iconDefaults: DeskIconProps = {
  className: "w-5 h-5",
  fill: "none",
  viewBox: "0 0 64 64",
  xmlns: "http://www.w3.org/2000/svg",
  "aria-hidden": true,
};

export function WeatherIcon(props: DeskIconProps) {
  return (
    <svg {...iconDefaults} {...props}>
      <g stroke="#F59E0B" strokeLinecap="round" strokeWidth="3">
        <path d="M17 3v4M5 8l3 3M2 19h4M29 8l-3 3M32 19h-4" />
      </g>
      <circle cx="17" cy="18" r="8" fill="#F59E0B" />
      <circle cx="17" cy="18" r="5.2" fill="none" stroke="#EA580C" strokeWidth="2" />
      <path d="M29 39h25a8 8 0 0 0 .4-16 11.5 11.5 0 0 0-22.1 2.4A7 7 0 0 0 29 39Z" fill="#3B82F6" />
      <path d="m41 28-6 10h5l-2 8 9-12h-5l3-6h-4Z" fill="#F59E0B" />
      <path d="m53 36-4 6h3l-1 5 6-8h-3l2-3h-3Z" fill="#F8FAFC" />
      <path d="M8 49h26a7 7 0 0 0 .2-14 10 10 0 0 0-19.2 2A6.5 6.5 0 0 0 8 49Z" fill="#E5E7EB" />
      <path d="M9 45.5a6.5 6.5 0 0 0 4 3.5h20a7 7 0 0 0 1.8-3.5H9Z" fill="#D1D5DB" />
      <path d="m15 43-2 4m13-4-2 4m-9 5-2 4m14-4-2 4m12-4-2 4" fill="none" stroke="#2563EB" strokeLinecap="round" strokeWidth="3" />
    </svg>
  );
}

export function TravelIcon(props: DeskIconProps) {
  return (
    <svg {...iconDefaults} {...props}>
      <circle cx="34" cy="33" r="22" fill="#3B82F6" />
      <path d="M13 30c5-8 12-13 22-15l4 5-5 5 2 6-6 4-2 9-7 5c-6-4-9-11-8-19Z" fill="#84CC16" />
      <path d="m40 14 6 4-2 6 7 4 5 7-5 9-8 4-5-6 3-7-6-4 1-7 6-3 2-5Z" fill="#84CC16" />
      <path d="m5 17 15 3 6 5-2 3-7-2-8 3-3-3 7-3-9-3Z" fill="#F87171" />
      <path d="m11 16-2 8m5-7-2 7" stroke="#F87171" strokeLinecap="round" strokeWidth="2" />
      <path d="M45 37h13v20H42V40a3 3 0 0 1 3-3Z" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
      <path d="M47 37v-3a4 4 0 0 1 8 0v3" fill="none" stroke="#B45309" strokeWidth="2.5" />
      <circle cx="47" cy="54" r="1.3" fill="#3B82F6" />
      <circle cx="54" cy="43" r="1.5" fill="#F87171" />
      <path d="m48 48 2-2 2 2-2 2-2-2Z" fill="#A855F7" />
    </svg>
  );
}

export function FinanceIcon(props: DeskIconProps) {
  return (
    <svg {...iconDefaults} {...props}>
      <path d="M24 7h30v40H24z" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
      <path d="M30 14h18M30 42h18" stroke="#65A30D" strokeLinecap="round" strokeWidth="2" />
      <text x="39" y="33" fill="#65A30D" fontFamily="Arial,sans-serif" fontSize="20" fontWeight="700" textAnchor="middle">$</text>
      <ellipse cx="17" cy="49" rx="12" ry="5" fill="#F59E0B" />
      <path d="M5 44v5c0 3 5 5 12 5s12-2 12-5v-5" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
      <ellipse cx="17" cy="44" rx="12" ry="5" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
      <path d="M8 38v4c0 2 4 4 9 4s9-2 9-4v-4" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
      <ellipse cx="17" cy="38" rx="9" ry="4" fill="#FDE68A" stroke="#B45309" strokeWidth="1.5" />
      <rect x="36" y="34" width="23" height="27" rx="4" fill="#4ADE80" stroke="#15803D" strokeWidth="1.5" />
      <rect x="39" y="38" width="17" height="6" rx="1.5" fill="#3B82F6" />
      <g fill="#F59E0B">
        <circle cx="41" cy="49" r="1.8" /><circle cx="47" cy="49" r="1.8" /><circle cx="53" cy="49" r="1.8" />
        <circle cx="41" cy="56" r="1.8" /><circle cx="47" cy="56" r="1.8" /><rect x="51" y="54" width="4" height="4" rx="1" />
      </g>
    </svg>
  );
}

export function PlanningIcon(props: DeskIconProps) {
  return (
    <svg {...iconDefaults} {...props}>
      <rect x="15" y="5" width="35" height="43" rx="5" fill="#818CF8" stroke="#6366F1" strokeWidth="2" />
      <rect x="25" y="3" width="15" height="6" rx="3" fill="#6366F1" />
      <text x="32.5" y="19" fill="#F8FAFC" fontFamily="Arial,sans-serif" fontSize="8" fontWeight="700" textAnchor="middle">Plan</text>
      <path d="m21 26 2.5 2.5 4-5M21 36l2.5 2.5 4-5" fill="none" stroke="#84CC16" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
      <path d="M29 26h11M29 36h11" stroke="#E0E7FF" strokeLinecap="round" strokeWidth="2" />
      <rect x="3" y="43" width="23" height="15" rx="3" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
      <path d="M9 43v-3a4 4 0 0 1 8 0v3" fill="none" stroke="#B45309" strokeWidth="2" />
      <circle cx="50" cy="48" r="10" fill="#F8FAFC" stroke="#DC2626" strokeWidth="3" />
      <circle cx="50" cy="48" r="5" fill="#DC2626" />
      <path d="m51 47 10-10m-3 1 3-1-1 3" fill="none" stroke="#78350F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

export function CareerIcon(props: DeskIconProps) {
  return (
    <svg {...iconDefaults} {...props}>
      <path d="M29 27h7v31h-7z" fill="#A87E62" stroke="#18181B" strokeLinejoin="round" strokeWidth="2.5" />
      <path d="M33 8H8v18h25l14-9-14-9Z" fill="#A87E62" stroke="#18181B" strokeLinejoin="round" strokeWidth="2.5" />
      <text x="22" y="20" fill="#18181B" fontFamily="Arial,sans-serif" fontSize="7.5" fontWeight="800" textAnchor="middle">CAREER</text>
      <path d="M6 57c4-5 7-5 10 0 3-5 6-5 9 0 3-5 6-5 9 0 3-5 6-5 9 0 3-5 6-5 9 0 2-4 4-4 7 0H6Z" fill="#BEF264" />
      <path d="M9 55v-4m6 5 1-5m26 5v-4m6 5 1-5" stroke="#65A30D" strokeLinecap="round" strokeWidth="2" />
    </svg>
  );
}

export function HealthIcon(props: DeskIconProps) {
  return (
    <svg {...iconDefaults} {...props}>
      <circle cx="48" cy="16" r="12" fill="#E0E7FF" />
      <path d="M48 9v14m-7-7h14" stroke="#F87171" strokeLinecap="round" strokeWidth="4" />
      <path d="M31 49C14 38 11 29 17 23c5-5 11-2 14 3 4-6 12-8 16-2 5 7-1 16-16 25Z" fill="#F87171" />
      <path d="M11 35h8l4-7 5 14 5-9 3 4h9" fill="none" stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
      <path d="M17 42c2 5 7 9 14 14 8-5 14-10 17-16l-7 2-7 8-8-1-8-7Z" fill="#FDBA74" />
      <path d="M7 39c2-2 5-2 7 0l8 7-4 7-9-5c-4-2-5-6-2-9Z" fill="#FDBA74" />
      <path d="m15 42 5-7 5 4-5 8" fill="#38BDF8" />
    </svg>
  );
}

export function KitchenIcon(props: DeskIconProps) {
  return (
    <svg {...iconDefaults} {...props}>
      <rect x="7" y="15" width="50" height="44" rx="5" fill="#84CC16" stroke="#4D7C0F" strokeWidth="2" />
      <path d="M7 29h50" stroke="#4D7C0F" strokeWidth="2" />
      <circle cx="18" cy="22" r="5" fill="#D1D5DB" stroke="#6B7280" strokeWidth="2" />
      <circle cx="42" cy="22" r="5" fill="#27272A" stroke="#18181B" strokeWidth="2" />
      <rect x="18" y="35" width="28" height="19" rx="3" fill="#93C5FD" stroke="#2563EB" strokeWidth="2" />
      <rect x="23" y="39" width="18" height="11" rx="2" fill="#DBEAFE" />
      <path d="M8 13h20l-2 17H10L8 13Z" fill="#9CA3AF" stroke="#4B5563" strokeWidth="2" />
      <path d="M10 13c1-5 15-5 16 0" fill="#D1D5DB" stroke="#4B5563" strokeWidth="2" />
      <path d="M28 11c-4-4 4-5 0-9m9 9c-4-4 4-5 0-9" fill="none" stroke="#EF4444" strokeLinecap="round" strokeWidth="2.5" />
      <path d="M42 13h12l-2 15H44l-2-15Zm0 4h-5" fill="#27272A" stroke="#18181B" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

export function StudyIcon(props: DeskIconProps) {
  return (
    <svg {...iconDefaults} {...props}>
      <path d="M4 23h26v34c-8-6-17-7-26-4V23Zm56 0H34v34c8-6 17-7 26-4V23Z" fill="#EA580C" stroke="#9A3412" strokeLinejoin="round" strokeWidth="2" />
      <path d="M8 28h18m-18 5h16m-16 5h18m12-10h18m-18 5h16m-16 5h18" stroke="#FDBA74" strokeLinecap="round" strokeWidth="2" />
      <circle cx="31" cy="19" r="10" fill="#FDBA74" />
      <path d="M21 18c0-9 5-13 12-12 6 1 9 5 8 12l-5-5-4 2-6-1-5 4Z" fill="#18181B" />
      <path d="M19 11 14 7m-2 14h-6m47-10 5-4m1 14h5" stroke="#1D4ED8" strokeLinecap="round" strokeWidth="2.5" />
      <path d="m12 30 1.5 2.5 2.5 1.5-2.5 1.5-1.5 2.5-1.5-2.5L8 35.5l2.5-1.5 1.5-2.5Zm41-17 1.3 2.2 2.2 1.3-2.2 1.3L53 21l-1.3-2.2-2.2-1.3 2.2-1.3L53 13Z" fill="#2563EB" />
      <path d="m46 24 1.2 2 2 1.2-2 1.2-1.2 2-1.2-2-2-1.2 2-1.2 1.2-2Z" fill="#9333EA" />
    </svg>
  );
}

export const DESK_THEMES = {
  weather: {
    hex: "#38bdf8",
    text: "text-sky-400",
    badge: "border border-sky-500/30 bg-sky-500/15 text-sky-400",
    iconBadge: "border border-sky-500/30 bg-sky-500/15 group-hover:bg-sky-500/25",
    hover: "hover:border-sky-400/50 hover:bg-sky-500/25 hover:text-sky-300",
    groupHoverText: "group-hover:text-sky-300",
    activeRow: "border-sky-400/50 bg-sky-500/25 text-sky-200 shadow-[0_0_16px_rgba(245,158,11,0.12)]",
    spinner: "border-sky-500/30 border-t-sky-400",
    activity: "bg-sky-400",
  },
  travel: {
    hex: "#fbbf24",
    text: "text-amber-400",
    badge: "border border-amber-500/30 bg-amber-500/15 text-amber-400",
    iconBadge: "border border-amber-500/30 bg-amber-500/15 group-hover:bg-amber-500/25",
    hover: "hover:border-amber-400/50 hover:bg-amber-500/25 hover:text-amber-300",
    groupHoverText: "group-hover:text-amber-300",
    activeRow: "border-amber-400/50 bg-amber-500/25 text-amber-200",
    spinner: "border-amber-500/30 border-t-amber-400",
    activity: "bg-amber-400",
  },
  finance: {
    hex: "#34d399",
    text: "text-emerald-400",
    badge: "border border-emerald-500/30 bg-emerald-500/15 text-emerald-400",
    iconBadge: "border border-emerald-500/30 bg-emerald-500/15 group-hover:bg-emerald-500/25",
    hover: "hover:border-emerald-400/50 hover:bg-emerald-500/25 hover:text-emerald-300",
    groupHoverText: "group-hover:text-emerald-300",
    activeRow: "border-emerald-400/50 bg-emerald-500/25 text-emerald-200",
    spinner: "border-emerald-500/30 border-t-emerald-400",
    activity: "bg-emerald-400",
  },
  productivity: {
    hex: "#818cf8",
    text: "text-indigo-400",
    badge: "border border-indigo-500/30 bg-indigo-500/15 text-indigo-400",
    iconBadge: "border border-indigo-500/30 bg-indigo-500/15 group-hover:bg-indigo-500/25",
    hover: "hover:border-indigo-400/50 hover:bg-indigo-500/25 hover:text-indigo-300",
    groupHoverText: "group-hover:text-indigo-300",
    activeRow: "border-indigo-400/50 bg-indigo-500/25 text-indigo-200",
    spinner: "border-indigo-500/30 border-t-indigo-400",
    activity: "bg-indigo-400",
  },
  career: {
    hex: "#fdba74",
    text: "text-orange-300",
    badge: "border border-orange-500/30 bg-orange-500/15 text-orange-300",
    iconBadge: "border border-orange-500/30 bg-orange-500/15 group-hover:bg-orange-500/25",
    hover: "hover:border-orange-400/50 hover:bg-orange-500/25 hover:text-orange-200",
    groupHoverText: "group-hover:text-orange-200",
    activeRow: "border-orange-400/50 bg-orange-500/25 text-orange-200",
    spinner: "border-orange-500/30 border-t-orange-300",
    activity: "bg-orange-300",
  },
  health: {
    hex: "#fb7185",
    text: "text-rose-400",
    badge: "border border-rose-500/30 bg-rose-500/15 text-rose-400",
    iconBadge: "border border-rose-500/30 bg-rose-500/15 group-hover:bg-rose-500/25",
    hover: "hover:border-rose-400/50 hover:bg-rose-500/25 hover:text-rose-300",
    groupHoverText: "group-hover:text-rose-300",
    activeRow: "border-rose-400/50 bg-rose-500/25 text-rose-200",
    spinner: "border-rose-500/30 border-t-rose-400",
    activity: "bg-rose-400",
  },
  recipe: {
    hex: "#a3e635",
    text: "text-lime-400",
    badge: "border border-lime-500/30 bg-lime-500/15 text-lime-400",
    iconBadge: "border border-lime-500/30 bg-lime-500/15 group-hover:bg-lime-500/25",
    hover: "hover:border-lime-400/50 hover:bg-lime-500/25 hover:text-lime-300",
    groupHoverText: "group-hover:text-lime-300",
    activeRow: "border-lime-400/50 bg-lime-500/25 text-lime-200",
    spinner: "border-lime-500/30 border-t-lime-400",
    activity: "bg-lime-400",
  },
  study: {
    hex: "#fb923c",
    text: "text-orange-400",
    badge: "border border-orange-500/30 bg-orange-500/15 text-orange-400",
    iconBadge: "border border-orange-500/30 bg-orange-500/15 group-hover:bg-orange-500/25",
    hover: "hover:border-orange-400/50 hover:bg-orange-500/25 hover:text-orange-300",
    groupHoverText: "group-hover:text-orange-300",
    activeRow: "border-orange-400/50 bg-orange-500/25 text-orange-200",
    spinner: "border-orange-500/30 border-t-orange-400",
    activity: "bg-orange-400",
  },
} as const;

export type DeskId = keyof typeof DESK_THEMES;
export type DeskTheme = (typeof DESK_THEMES)[DeskId];

const deskIcons: Record<DeskId, DeskIconComponent> = {
  weather: WeatherIcon,
  travel: TravelIcon,
  finance: FinanceIcon,
  productivity: PlanningIcon,
  career: CareerIcon,
  health: HealthIcon,
  recipe: KitchenIcon,
  study: StudyIcon,
};

export function getDeskTheme(deskId: string): DeskTheme {
  const theme = Object.hasOwn(DESK_THEMES, deskId)
    ? DESK_THEMES[deskId as DeskId]
    : undefined;
  return theme ?? DESK_THEMES.productivity;
}

export function DeskIcon({
  deskId,
  ...props
}: DeskIconProps & { deskId: string }) {
  const Icon = deskIcons[deskId as DeskId] ?? PlanningIcon;
  return <Icon {...props} />;
}

export function AgentIcon({
  agent,
  ...props
}: DeskIconProps & { agent: Pick<Agent, "id" | "icon"> }) {
  return <DeskIcon deskId={agent.id} {...props} />;
}

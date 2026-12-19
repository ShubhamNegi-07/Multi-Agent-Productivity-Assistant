import { useId, type SVGProps } from "react";
import type { Agent } from "@/lib/api";

type DeskIconProps = SVGProps<SVGSVGElement>;

export const DESK_THEMES = {
  weather: {
    hex: "#38bdf8",
    text: "text-sky-800",
    badge: "border border-sky-500/30 bg-sky-500/15 text-sky-800",
    iconBadge: "border border-sky-500/30 bg-sky-500/15 group-hover:bg-sky-500/25",
    hover: "hover:border-sky-400/50 hover:bg-sky-500/25 hover:text-sky-800",
    groupHoverText: "group-hover:text-sky-800",
    activeRow: "border-sky-400/50 bg-sky-500/25 text-sky-800 shadow-[0_0_16px_rgba(245,158,11,0.12)]",
    spinner: "border-sky-500/30 border-t-sky-400",
    activity: "bg-sky-400",
  },
  travel: {
    hex: "#fbbf24",
    text: "text-amber-800",
    badge: "border border-amber-500/30 bg-amber-500/15 text-amber-800",
    iconBadge: "border border-amber-500/30 bg-amber-500/15 group-hover:bg-amber-500/25",
    hover: "hover:border-amber-400/50 hover:bg-amber-500/25 hover:text-amber-800",
    groupHoverText: "group-hover:text-amber-800",
    activeRow: "border-amber-400/50 bg-amber-500/25 text-amber-800",
    spinner: "border-amber-500/30 border-t-amber-400",
    activity: "bg-amber-400",
  },
  finance: {
    hex: "#34d399",
    text: "text-emerald-800",
    badge: "border border-emerald-500/30 bg-emerald-500/15 text-emerald-800",
    iconBadge: "border border-emerald-500/30 bg-emerald-500/15 group-hover:bg-emerald-500/25",
    hover: "hover:border-emerald-400/50 hover:bg-emerald-500/25 hover:text-emerald-800",
    groupHoverText: "group-hover:text-emerald-800",
    activeRow: "border-emerald-400/50 bg-emerald-500/25 text-emerald-800",
    spinner: "border-emerald-500/30 border-t-emerald-400",
    activity: "bg-emerald-400",
  },
  productivity: {
    hex: "#818cf8",
    text: "text-indigo-800",
    badge: "border border-indigo-500/30 bg-indigo-500/15 text-indigo-800",
    iconBadge: "border border-indigo-500/30 bg-indigo-500/15 group-hover:bg-indigo-500/25",
    hover: "hover:border-indigo-400/50 hover:bg-indigo-500/25 hover:text-indigo-800",
    groupHoverText: "group-hover:text-indigo-800",
    activeRow: "border-indigo-400/50 bg-indigo-500/25 text-indigo-800",
    spinner: "border-indigo-500/30 border-t-indigo-400",
    activity: "bg-indigo-400",
  },
  career: {
    hex: "#fdba74",
    text: "text-orange-800",
    badge: "border border-orange-500/30 bg-orange-500/15 text-orange-800",
    iconBadge: "border border-orange-500/30 bg-orange-500/15 group-hover:bg-orange-500/25",
    hover: "hover:border-orange-400/50 hover:bg-orange-500/25 hover:text-orange-800",
    groupHoverText: "group-hover:text-orange-800",
    activeRow: "border-orange-400/50 bg-orange-500/25 text-orange-800",
    spinner: "border-orange-500/30 border-t-orange-300",
    activity: "bg-orange-300",
  },
  health: {
    hex: "#fb7185",
    text: "text-rose-800",
    badge: "border border-rose-500/30 bg-rose-500/15 text-rose-800",
    iconBadge: "border border-rose-500/30 bg-rose-500/15 group-hover:bg-rose-500/25",
    hover: "hover:border-rose-400/50 hover:bg-rose-500/25 hover:text-rose-800",
    groupHoverText: "group-hover:text-rose-800",
    activeRow: "border-rose-400/50 bg-rose-500/25 text-rose-800",
    spinner: "border-rose-500/30 border-t-rose-400",
    activity: "bg-rose-400",
  },
  recipe: {
    hex: "#a3e635",
    text: "text-lime-800",
    badge: "border border-lime-500/30 bg-lime-500/15 text-lime-800",
    iconBadge: "border border-lime-500/30 bg-lime-500/15 group-hover:bg-lime-500/25",
    hover: "hover:border-lime-400/50 hover:bg-lime-500/25 hover:text-lime-800",
    groupHoverText: "group-hover:text-lime-800",
    activeRow: "border-lime-400/50 bg-lime-500/25 text-lime-800",
    spinner: "border-lime-500/30 border-t-lime-400",
    activity: "bg-lime-400",
  },
  study: {
    hex: "#fb923c",
    text: "text-orange-800",
    badge: "border border-orange-500/30 bg-orange-500/15 text-orange-800",
    iconBadge: "border border-orange-500/30 bg-orange-500/15 group-hover:bg-orange-500/25",
    hover: "hover:border-orange-400/50 hover:bg-orange-500/25 hover:text-orange-800",
    groupHoverText: "group-hover:text-orange-800",
    activeRow: "border-orange-400/50 bg-orange-500/25 text-orange-800",
    spinner: "border-orange-500/30 border-t-orange-400",
    activity: "bg-orange-400",
  },
} as const;

export type DeskId = keyof typeof DESK_THEMES;
export type DeskTheme = (typeof DESK_THEMES)[DeskId];

// Each silhouette shares a face baseline so it stays legible at sidebar sizes.
const characters = {
  weather: { body: "M4 44Q3 34 12 29Q10 16 22 16Q30 5 40 16Q54 13 54 29Q64 36 59 48Q56 57 32 57Q8 58 4 49Z", shade: "#2852bf" },
  travel: { body: "M5 46Q6 33 16 27Q23 8 36 11Q47 12 48 24Q59 30 59 46Q60 57 33 57Q4 59 5 46Z", shade: "#c45b12" },
  finance: { body: "M6 46Q7 32 15 20Q21 10 32 13Q44 8 51 22Q59 35 58 47Q56 58 32 57Q7 59 6 46Z", shade: "#087d62" },
  productivity: { body: "M6 45Q5 24 14 19Q16 10 27 14Q40 5 47 17Q58 21 58 43Q61 58 32 57Q6 58 6 45Z", shade: "#5c41bd" },
  career: { body: "M7 47Q6 24 20 19Q28 8 39 12Q50 15 51 25Q60 33 58 47Q55 58 32 57Q8 59 7 47Z", shade: "#bf603d" },
  health: { body: "M4 43Q5 25 16 23Q17 11 29 15Q39 8 48 21Q58 25 60 43Q63 58 33 57Q5 58 4 43Z", shade: "#be3769" },
  recipe: { body: "M5 48Q4 31 17 24Q22 12 33 15Q47 12 51 27Q61 34 58 49Q56 58 32 57Q6 58 5 48Z", shade: "#639125" },
  study: { body: "M6 47Q9 33 20 18Q28 5 37 12Q47 19 56 38Q67 58 34 57Q2 59 6 47Z", shade: "#cd5126" },
} as const;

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
  const id = Object.hasOwn(characters, deskId) ? deskId as DeskId : "productivity";
  const gradient = useId();
  const { body, shade } = characters[id];
  return (
    <svg viewBox="0 0 64 64" className="size-5" aria-hidden="true" {...props}>
      <defs>
        <radialGradient id={gradient} cx="38%" cy="19%" r="89%">
          <stop stopColor="#fff" stopOpacity=".8" />
          <stop offset=".53" stopColor={DESK_THEMES[id].hex} />
          <stop offset="1" stopColor={shade} />
        </radialGradient>
      </defs>
      <ellipse cx="32" cy="59" rx="18" ry="2.3" fill={shade} opacity=".22" />
      <g className="jelly-body" style={{ animationDelay: (-Object.keys(characters).indexOf(id) * 0.37) + "s" }}>
        <path d={body} fill={DESK_THEMES[id].hex} />
        <path d={body} fill={`url(#${gradient})`} />
        <ellipse cx="24" cy="21" rx="6" ry="2.3" transform="rotate(-22 24 21)" fill="white" opacity=".36" />
        <g fill="#ff99b0" opacity=".62">
          <ellipse cx="16" cy="41" rx="3.6" ry="2.9" />
          <ellipse cx="48" cy="41" rx="3.6" ry="2.9" />
        </g>
        <g className="jelly-eyes" fill="#201d29">
          <ellipse cx="24" cy="35" rx="3.4" ry="4.3" />
          <ellipse cx="40" cy="35" rx="3.4" ry="4.3" />
          <circle cx="23" cy="33.5" r="1.1" fill="white" />
          <circle cx="39" cy="33.5" r="1.1" fill="white" />
        </g>
        <path d="M29 43q3 3 6 0" fill="none" stroke="#332339" strokeWidth="2" strokeLinecap="round" />
        {id === "weather" && (
          <g stroke="#d78216" strokeWidth="2.8" strokeLinecap="round">
            <path d="M46 4v3m9 1-2 2m6 6h-3m-15-8 2 2" />
            <circle cx="47" cy="17" r="7" fill="#ffcf52" />
          </g>
        )}
        {id === "travel" && (
          <g transform="rotate(9 49 50)">
            <rect x="44" y="39" width="10" height="8" rx="3" fill="none" stroke="#573625" strokeWidth="3" />
            <rect x="36" y="43" width="26" height="16" rx="4" fill="#ad6234" stroke="#59382c" strokeWidth="2" />
            <path d="M42 44v14m14-14v14" stroke="#ffdb91" strokeWidth="3" />
          </g>
        )}
        {id === "finance" && (
          <g>
            <circle cx="49" cy="49" r="11" fill="#ffd567" stroke="#96651a" strokeWidth="2.5" />
            <path d="M52 44c-7-3-10 4-3 5s4 7-3 5m3-13v15" fill="none" stroke="#855014" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}
        {id === "productivity" && (
          <g transform="rotate(9 50 47)">
            <rect x="40" y="36" width="20" height="24" rx="3" fill="#fff6dc" stroke="#574582" strokeWidth="2" />
            <rect x="44" y="33" width="12" height="6" rx="2" fill="#67528f" />
            <path d="m44 48 4 4 8-9" fill="none" stroke="#43825b" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        )}
        {id === "career" && (
          <g>
            <path d="m22 46 10 4 10-4-5 9-5-4-5 4Z" fill="#fff3da" />
            <path d="m29 50 3-2 3 2-2 3 2 5-3 2-3-2 2-5Z" fill="#49345f" />
            <path d="M45 45v-4h9v4" fill="none" stroke="#513623" strokeWidth="3" />
            <rect x="39" y="44" width="22" height="15" rx="3" fill="#704931" />
            <path d="M40 49q10 5 20 0" fill="none" stroke="#eab27e" strokeWidth="2" />
          </g>
        )}
        {id === "health" && (
          <g>
            <path d="M10 25q21-10 44 0l-1 6q-23-8-44 0Z" fill="#fff1f4" />
            <path d="M44 46c-6-7-15 1-8 8l8 7 8-7c7-7-2-15-8-8Z" fill="#b32453" />
          </g>
        )}
        {id === "recipe" && (
          <g fill="#fff8e4" stroke="#9d8056" strokeWidth="1.7">
            <path d="m20 23-1-7q-8-7 0-10 3-2 6 1 4-8 10-3 3 2 3 5 8-3 10 3 1 5-6 7l-1 5Z" />
            <path d="m21 19 20 1" />
          </g>
        )}
        {id === "study" && (
          <g>
            <path d="m10 17 22-10 23 8-22 10Z" fill="#453659" />
            <path d="m53 16 1 12" stroke="#f0ae36" strokeWidth="3" strokeLinecap="round" />
            <g fill="none" stroke="#302036" strokeWidth="2.8">
              <circle cx="24" cy="35" r="7" /><circle cx="40" cy="35" r="7" /><path d="M30 34q2-2 4 0" />
            </g>
          </g>
        )}
      </g>
    </svg>
  );
}

export function AgentIcon({
  agent,
  ...props
}: DeskIconProps & { agent: Pick<Agent, "id" | "icon"> }) {
  return <DeskIcon deskId={agent.id} {...props} />;
}

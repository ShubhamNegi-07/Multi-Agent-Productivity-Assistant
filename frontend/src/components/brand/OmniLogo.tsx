interface OmniLogoProps {
  compact?: boolean;
}

export function OmniLogo({ compact = false }: OmniLogoProps) {
  return (
    <span className="inline-flex items-center gap-2">
      <img src="/favicon.svg" alt={compact ? "OmniDesk" : ""} className={compact ? "size-9" : "size-10"} />
      {!compact && <span className="font-hafferXh text-lg font-bold tracking-tight text-[#232037]">OmniDesk</span>}
    </span>
  );
}

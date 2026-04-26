export function TokenProofLogo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Hexagonal proof graph - institutional style */}
      <path d="M16 2L28 9V23L16 30L4 23V9L16 2Z" stroke="hsl(var(--primary))" strokeWidth="1.5" fill="none" strokeOpacity="0.4" />
      <path d="M16 6L24 11V21L16 26L8 21V11L16 6Z" stroke="hsl(var(--primary))" strokeWidth="1" fill="hsl(var(--primary))" fillOpacity="0.08" />
      {/* Inner nodes */}
      <circle cx="16" cy="8" r="2" fill="hsl(var(--primary))" />
      <circle cx="22" cy="14" r="2" fill="hsl(var(--primary))" />
      <circle cx="22" cy="20" r="2" fill="hsl(var(--primary))" fillOpacity="0.7" />
      <circle cx="16" cy="24" r="2" fill="hsl(var(--primary))" fillOpacity="0.5" />
      <circle cx="10" cy="20" r="2" fill="hsl(var(--primary))" fillOpacity="0.7" />
      <circle cx="10" cy="14" r="2" fill="hsl(var(--primary))" />
      {/* Center */}
      <circle cx="16" cy="16" r="2.5" fill="hsl(var(--primary))" />
      {/* Connecting lines */}
      <line x1="16" y1="8" x2="22" y2="14" stroke="hsl(var(--primary))" strokeWidth="0.8" strokeOpacity="0.3" />
      <line x1="22" y1="14" x2="22" y2="20" stroke="hsl(var(--primary))" strokeWidth="0.8" strokeOpacity="0.3" />
      <line x1="22" y1="20" x2="16" y2="24" stroke="hsl(var(--primary))" strokeWidth="0.8" strokeOpacity="0.3" />
      <line x1="16" y1="24" x2="10" y2="20" stroke="hsl(var(--primary))" strokeWidth="0.8" strokeOpacity="0.3" />
      <line x1="10" y1="20" x2="10" y2="14" stroke="hsl(var(--primary))" strokeWidth="0.8" strokeOpacity="0.3" />
      <line x1="10" y1="14" x2="16" y2="8" stroke="hsl(var(--primary))" strokeWidth="0.8" strokeOpacity="0.3" />
      {/* Radials to center */}
      <line x1="16" y1="16" x2="16" y2="8" stroke="hsl(var(--primary))" strokeWidth="0.5" strokeOpacity="0.2" />
      <line x1="16" y1="16" x2="22" y2="14" stroke="hsl(var(--primary))" strokeWidth="0.5" strokeOpacity="0.2" />
      <line x1="16" y1="16" x2="10" y2="14" stroke="hsl(var(--primary))" strokeWidth="0.5" strokeOpacity="0.2" />
    </svg>
  );
}

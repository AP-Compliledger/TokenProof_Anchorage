import { cn } from "@/lib/utils";

interface Source {
  label: string;
  status: string;
}

const DEFAULT_SOURCES: Source[] = [
  { label: "Issuer Registry", status: "connected" },
  { label: "Reserve Oracle", status: "connected" },
  { label: "Custodian Attestation", status: "pending" },
  { label: "Legal Classification Service", status: "offline" },
];

const statusDot: Record<string, string> = {
  connected: "bg-certified",
  pending: "bg-conditional",
  offline: "bg-revoked",
};

const statusLabel: Record<string, string> = {
  connected: "text-certified",
  pending: "text-conditional",
  offline: "text-revoked",
};

export function ProofSourcesPanel({ sources }: { sources?: Source[] }) {
  const data = sources || DEFAULT_SOURCES;

  return (
    <div className="rounded-lg border border-border bg-card p-6 space-y-4">
      <h3 className="text-sm font-semibold text-foreground tracking-tight">Proof Sources</h3>
      <div className="space-y-3">
        {data.map((s) => (
          <div key={s.label} className="flex items-center justify-between text-sm">
            <span className="text-foreground">{s.label}</span>
            <div className="flex items-center gap-2">
              <span className={cn("h-2 w-2 rounded-full", statusDot[s.status] || "bg-muted-foreground")} />
              <span className={cn("text-xs capitalize", statusLabel[s.status] || "text-muted-foreground")}>{s.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

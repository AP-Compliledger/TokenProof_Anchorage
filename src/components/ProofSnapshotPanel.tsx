import { cn } from "@/lib/utils";

interface ProofItem {
  label: string;
  status: "certified" | "conditional" | "revoked" | "pending";
  version?: number;
  issuedAt?: string;
}

const PROOF_ITEMS: ProofItem[] = [
  { label: "Issuer Entity Certification", status: "certified", version: 2, issuedAt: "2025-01-18" },
  { label: "Issuer Identity", status: "certified", version: 3, issuedAt: "2025-01-15" },
  { label: "Reserve Attestation", status: "certified", version: 2, issuedAt: "2025-01-10" },
  { label: "Custodian Letter", status: "conditional", version: 1, issuedAt: "2024-12-20" },
  { label: "Asset Classification", status: "pending" },
];

const dotColor: Record<string, string> = {
  certified: "bg-certified",
  conditional: "bg-conditional",
  revoked: "bg-revoked",
  pending: "bg-muted-foreground",
};

export function ProofSnapshotPanel({ items }: { items?: ProofItem[] }) {
  const data = items || PROOF_ITEMS;

  return (
    <div className="rounded-lg border border-border bg-card p-6 space-y-4">
      <h3 className="text-sm font-semibold text-foreground tracking-tight">Proof Snapshot</h3>
      <div className="space-y-3">
        {data.map((item, i) => (
          <div key={i} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2.5">
              <span className={cn("h-2 w-2 rounded-full", dotColor[item.status])} />
              <span className="text-foreground">{item.label}</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              {item.version != null && <span className="font-mono">v{item.version}</span>}
              {item.issuedAt && <span>{item.issuedAt}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

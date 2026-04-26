import { cn } from "@/lib/utils";

interface Node {
  label: string;
  active: boolean;
}

const DEFAULT_NODES: Node[] = [
  { label: "Issuer Entity Certification", active: true },
  { label: "Asset Classification", active: true },
  { label: "Disclosure / Proof Inputs", active: true },
  { label: "Anchorage Certification", active: false },
];

export function ComplianceGraph({
  status = "certified",
  nodes,
}: {
  status?: "certified" | "conditional" | "revoked";
  nodes?: Node[];
}) {
  const data = nodes || DEFAULT_NODES;
  const statusColor: Record<string, string> = {
    certified: "border-certified text-certified",
    conditional: "border-conditional text-conditional",
    revoked: "border-revoked text-revoked",
  };

  return (
    <div className="rounded-lg border border-border bg-card p-6 space-y-4">
      <h3 className="text-sm font-semibold text-foreground tracking-tight">Compliance Graph</h3>
      <div className="flex flex-col items-center gap-0">
        {data.map((node, i) => (
          <div key={node.label} className="flex flex-col items-center">
            <div
              className={cn(
                "rounded-md border px-4 py-2 text-xs font-medium",
                node.active
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : "border-border bg-muted text-muted-foreground"
              )}
            >
              {node.label}
            </div>
            {i < data.length && <div className="w-px h-4 bg-border" />}
          </div>
        ))}
        <div
          className={cn(
            "rounded-md border-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider",
            statusColor[status]
          )}
        >
          {status}
        </div>
      </div>
    </div>
  );
}

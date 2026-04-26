import { cn } from "@/lib/utils";

const endpoints = [
  {
    method: "POST",
    path: "proof.create(token_id, proof_type, proof_hash)",
    description: "Submit proof evidence into the TokenProof issuance compliance workflow",
    example: `tokenProof.createProof({ token_id: 312769, proof_type: "issuer_identity", proof_hash: "a1b2c3..." })`,
  },
  {
    method: "GET",
    path: "proof.list(token_id)",
    description: "Get the latest proofs attached to a governed asset",
    example: `tokenProof.getProofs(312769)`,
  },
  {
    method: "GET",
    path: "proof.history(token_id, proof_type)",
    description: "Get proof lineage for a specific compliance evidence type",
    example: `tokenProof.getProofHistory(312769, "issuer_identity")`,
  },
  {
    method: "GET",
    path: "decision.get(token_id)",
    description: "Get the current TokenProof decision for a governed asset",
    example: `tokenProof.getDecision(312769)`,
  },
  {
    method: "GET",
    path: "passport.get(token_id)",
    description: "Get the authoritative compliance passport for a governed asset",
    example: `tokenProof.getPassport(312769)`,
  },
  {
    method: "GET",
    path: "system.health()",
    description: "Check service availability and integration health",
    example: `tokenProof.getHealth()`,
  },
];

const methodColors: Record<string, string> = {
  GET: "text-certified bg-certified/10 border-certified/30",
  POST: "text-secondary bg-secondary/10 border-secondary/30",
};

export default function ApiDocsPage() {
  return (
    <div className="container py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Integration Model</h1>
        <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground mt-1">
          Product integration surface for TokenProof by CompliLedger on Anchorage Digital
        </p>
      </div>

      <div className="space-y-4">
        {endpoints.map((ep) => (
          <div key={ep.path + ep.method} className="rounded-lg border border-border bg-card panel-glow overflow-hidden">
            <div className="flex items-center gap-3 px-5 py-3 border-b border-border">
              <span className={cn("text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded border", methodColors[ep.method])}>
                {ep.method}
              </span>
              <code className="text-sm font-mono text-foreground">{ep.path}</code>
            </div>
            <div className="px-5 py-3 space-y-3">
              <p className="text-xs text-muted-foreground">{ep.description}</p>
              <div className="rounded bg-background border border-border p-3">
                <pre className="text-[11px] font-mono text-muted-foreground overflow-x-auto whitespace-pre-wrap">{ep.example}</pre>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

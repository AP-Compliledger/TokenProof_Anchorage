import { cn } from "@/lib/utils";
import { FileCheck2, Shield } from "lucide-react";

function hashCode(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return h;
}

function computeSnapshotHash(obj: unknown): string {
  const str = JSON.stringify(obj || {});
  const h = Math.abs(hashCode(str)).toString(16).padStart(8, "0");
  return `0x${h}`;
}

export interface ProofCertificateData {
  tokenId: string;
  assetClassification?: string;
  issuerLegalName?: string;
  issuerRegistrationStatus?: string;
  jurisdiction?: string;
  decisionStatus: string;
  policyVersion: string;
  decisionVersion?: string;
  snapshotHash?: string;
  evaluatedAt?: string;
  anchorStatus?: string;
  registryAppId?: string;
  transactionId?: string;
  proofSnapshot?: unknown;
  expiresAt?: string;
}

export function generateCertificateId(tokenId: string, expiresAt?: string): string {
  const seed = tokenId + (expiresAt || new Date().toISOString());
  return `TP-CERT-${new Date().getFullYear()}-${String(Math.abs(hashCode(seed)) % 100000).padStart(5, "0")}`;
}

interface ProofCertificateCardProps {
  data: ProofCertificateData;
  variant?: "full" | "compact" | "raw";
}

export function ProofCertificateCard({ data, variant = "full" }: ProofCertificateCardProps) {
  const certId = generateCertificateId(data.tokenId, data.expiresAt);
  const snapshotHash = data.snapshotHash || computeSnapshotHash(data.proofSnapshot);

  const statusColor =
    data.decisionStatus === "certified" ? "text-certified" :
    data.decisionStatus === "conditional" ? "text-conditional" : "text-revoked";

  const statusBorder =
    data.decisionStatus === "certified" ? "border-certified/40" :
    data.decisionStatus === "conditional" ? "border-conditional/40" : "border-revoked/40";

  const statusGlow =
    data.decisionStatus === "certified" ? "shadow-[0_0_40px_-8px_hsl(var(--certified)/0.25)]" :
    data.decisionStatus === "conditional" ? "shadow-[0_0_40px_-8px_hsl(var(--conditional)/0.25)]" : "shadow-[0_0_40px_-8px_hsl(var(--revoked)/0.25)]";

  const fields = [
    { label: "Certificate ID", value: certId, mono: true },
    { label: "Token ID", value: data.tokenId },
    { label: "Asset Classification", value: data.assetClassification || "Security Token" },
    { label: "Issuer Legal Name", value: data.issuerLegalName || "Example Capital LLC" },
    { label: "Issuer Registration", value: data.issuerRegistrationStatus || "Active — Registered" },
    { label: "Jurisdiction", value: data.jurisdiction || "United States — Delaware" },
    { label: "Decision Status", value: data.decisionStatus.toUpperCase(), highlight: true },
    { label: "Policy Version", value: data.policyVersion },
    { label: "Decision Version", value: data.decisionVersion || "1.0.0" },
    { label: "Proof Snapshot Hash", value: snapshotHash, mono: true },
    { label: "Evaluated At", value: data.evaluatedAt ? new Date(data.evaluatedAt).toLocaleString() : "—" },
    { label: "Anchor Status", value: (data.anchorStatus || "not_anchored").replace(/_/g, " ") },
    { label: "Registry App ID", value: data.registryAppId || "—" },
    { label: "Transaction ID", value: data.transactionId || "—", mono: true },
  ];

  if (variant === "raw") {
    return (
      <div className="rounded-lg border border-border bg-card p-4 md:p-5 space-y-4 panel-glow">
        <div className="flex items-center gap-2 flex-wrap">
          <FileCheck2 className="h-4 w-4 text-secondary" />
          <h3 className="text-sm font-semibold text-foreground tracking-tight">Proof Certificate (Raw)</h3>
          <span className="ml-auto text-[9px] font-mono text-muted-foreground">{certId}</span>
        </div>
        <pre className="rounded bg-background border border-border p-3 text-[10px] font-mono text-muted-foreground overflow-auto max-h-64">
{JSON.stringify(
  fields.reduce((acc, f) => ({ ...acc, [f.label.toLowerCase().replace(/\s/g, "_")]: f.value }), {}),
  null,
  2
)}
        </pre>
        {data.proofSnapshot && (
          <div className="border-t border-border pt-3 space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Proof Snapshot Data</span>
            <pre className="rounded bg-background border border-border p-3 text-[10px] font-mono text-muted-foreground overflow-auto max-h-40">
              {JSON.stringify(data.proofSnapshot, null, 2)}
            </pre>
          </div>
        )}
      </div>
    );
  }

  const displayFields = variant === "compact"
    ? fields.filter(f => ["Certificate ID", "Token ID", "Decision Status", "Policy Version", "Anchor Status"].includes(f.label))
    : fields;

  return (
    <div className={cn(
      "rounded-xl border-2 bg-card p-4 md:p-6 space-y-4 md:space-y-5 panel-glow relative overflow-hidden transition-all",
      statusBorder, statusGlow
    )}>
      {/* Watermark */}
      <div className="absolute top-3 right-4 text-[9px] font-mono text-muted-foreground/20 uppercase tracking-[0.2em] select-none hidden sm:block">
        TokenProof Certificate
      </div>

      {/* Header */}
      <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
        <div className={cn(
          "flex items-center justify-center h-8 w-8 sm:h-9 sm:w-9 rounded-lg border shrink-0",
          data.decisionStatus === "certified" && "border-certified/30 bg-certified/10",
          data.decisionStatus === "conditional" && "border-conditional/30 bg-conditional/10",
          data.decisionStatus === "revoked" && "border-revoked/30 bg-revoked/10",
        )}>
          <Shield className={cn("h-4 w-4 sm:h-5 sm:w-5", statusColor)} />
        </div>
        <div className="min-w-0">
          <h3 className="text-sm sm:text-base font-bold text-foreground tracking-tight">Proof Certificate</h3>
          <span className="text-[9px] sm:text-[10px] font-mono text-muted-foreground">{certId}</span>
        </div>
        <span className={cn(
          "sm:ml-auto inline-flex items-center gap-1.5 rounded-md border px-2 sm:px-3 py-1 text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider",
          data.decisionStatus === "certified" && "border-certified/30 bg-certified/10 text-certified",
          data.decisionStatus === "conditional" && "border-conditional/30 bg-conditional/10 text-conditional",
          data.decisionStatus === "revoked" && "border-revoked/30 bg-revoked/10 text-revoked",
        )}>
          <span className={cn("h-2 w-2 rounded-full",
            data.decisionStatus === "certified" && "bg-certified",
            data.decisionStatus === "conditional" && "bg-conditional",
            data.decisionStatus === "revoked" && "bg-revoked",
          )} />
          {data.decisionStatus}
        </span>
      </div>

      <div className="border-t border-border" />

      {/* Fields */}
      <div className="space-y-2.5 sm:space-y-3">
        {displayFields.map((item) => (
          <div key={item.label} className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-0.5 sm:gap-4">
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest whitespace-nowrap">{item.label}</span>
            <span className={cn(
              "text-xs font-mono truncate",
              item.highlight ? statusColor + " font-bold" : "text-foreground",
              item.mono && "text-[10px]"
            )}>
              {item.value}
            </span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="border-t border-border pt-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1">
        <span className="text-[9px] font-mono text-muted-foreground/40 uppercase tracking-widest">
          Canonical Compliance Artifact
        </span>
        <span className="text-[9px] font-mono text-muted-foreground/40">
          CompliLedger Enforcement Layer
        </span>
      </div>
    </div>
  );
}

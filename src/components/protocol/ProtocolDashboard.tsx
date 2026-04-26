import { useState, useEffect, useCallback, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { api, getLastToastState, setLastToastState, type ProtocolStatus, type GovernedState, type OnChainRecord } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Search, Shield, CheckCircle2, ShieldAlert, ShieldX, Clock, FileCheck2, Anchor, Play, AlertCircle } from "lucide-react";
import { ProofCertificateCard } from "@/components/ProofCertificateCard";
import { cn } from "@/lib/utils";

const BADGE_CONFIG = {
  certified: {
    icon: CheckCircle2, label: "CERTIFIED",
    border: "border-certified/40", bg: "bg-certified/10", text: "text-certified",
    glow: "shadow-[0_0_30px_-5px_hsl(var(--certified)/0.4)]",
  },
  conditional: {
    icon: ShieldAlert, label: "CONDITIONAL",
    border: "border-conditional/40", bg: "bg-conditional/10", text: "text-conditional",
    glow: "shadow-[0_0_30px_-5px_hsl(var(--conditional)/0.4)]",
  },
  revoked: {
    icon: ShieldX, label: "REVOKED",
    border: "border-revoked/40", bg: "bg-revoked/10", text: "text-revoked",
    glow: "shadow-[0_0_30px_-5px_hsl(var(--revoked)/0.4)]",
  },
  pending: {
    icon: Clock, label: "PENDING",
    border: "border-border", bg: "bg-muted/30", text: "text-muted-foreground",
    glow: "",
  },
} as const;

function RecordValue({ value }: { value: string }) {
  return <span className="text-xs font-mono truncate text-foreground">{value}</span>;
}

function ReasonBadges({ codes }: { codes: string[] }) {
  if (!codes || codes.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-1.5">
      {codes.map((code) => (
        <span key={code} className="inline-flex items-center rounded border border-conditional/30 bg-conditional/10 px-2 py-0.5 text-[9px] font-mono font-bold uppercase text-conditional">
          {code.replace(/_/g, " ")}
        </span>
      ))}
    </div>
  );
}

export function ProtocolDashboard() {
  const { toast } = useToast();
  const [tokenId, setTokenId] = useState("312769");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<ProtocolStatus | null>(null);
  const [governedState, setGovernedState] = useState<GovernedState | null>(null);
  const [onchain, setOnchain] = useState<OnChainRecord | null>(null);
  const [evaluating, setEvaluating] = useState(false);
  const [anchoring, setAnchoring] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const hadErrorRef = useRef(false);

  const load = useCallback(async () => {
    const id = Number(tokenId);
    if (!tokenId || isNaN(id) || id <= 0) return;
    setLoading(true);
    setError(null);
    try {
      const [d, gs, oc] = await Promise.all([
        api.getProtocolStatus(id),
        api.getGovernedState(id).catch(() => null),
        api.getOnChainState(id).catch(() => null),
      ]);
      setData(d);
      setGovernedState(gs);
      setOnchain(oc);
      if (hadErrorRef.current) {
        hadErrorRef.current = false;
        if (getLastToastState() === "offline") {
          setLastToastState("connected");
        }
      }
    } catch (e) {
      if (!hadErrorRef.current) {
        hadErrorRef.current = true;
        setLastToastState("offline");
      }
      setError((e as Error).message || "Failed to load token data");
    } finally {
      setLoading(false);
    }
  }, [tokenId]);

  useEffect(() => {
    load();
  }, [load]);

  const handleEvaluate = async () => {
    const id = Number(tokenId);
    if (!id || id <= 0) return;
    setEvaluating(true);
    setError(null);
    try {
      const result = await api.evaluateGovernedState(id);
      setGovernedState(result);
    } catch (e) {
      setError((e as Error).message || "Evaluation failed");
    } finally {
      setEvaluating(false);
    }
  };

  const handleAnchor = async () => {
    const id = Number(tokenId);
    if (!id || id <= 0) return;
    setAnchoring(true);
    setError(null);
    try {
      const result = await api.anchorGovernedState(id);
      setOnchain(result);
      // Refresh governed state to get updated anchor_status
      const gs = await api.getGovernedState(id).catch(() => null);
      if (gs) setGovernedState(gs);
    } catch (e) {
      setError((e as Error).message || "Anchoring failed");
    } finally {
      setAnchoring(false);
    }
  };

  const status = governedState?.decision_status || data?.status;
  const key = (status && status in BADGE_CONFIG ? status : "pending") as keyof typeof BADGE_CONFIG;
  const cfg = BADGE_CONFIG[key];
  const Icon = cfg.icon;
  const isAnchored = onchain?.anchor_status === "anchored";
  const reasonCodes = (governedState as any)?.reason_codes as string[] | undefined;

  const proofMap = new Map(
    (data?.proofs ?? []).map((p) => [
      p.proof_type.replace(/_/g, " "),
      { active: p.status === "verified" || p.status === "active", version: p.version, issuedAt: p.issued_at, status: p.status },
    ])
  );

  const GRAPH_NODES = ["Issuer Identity", "Custodian Verification", "Reserve Attestation", "Asset Classification", "Token Certification"];

  return (
    <div className="container px-4 py-6 md:py-8 space-y-6 md:space-y-8">
      <div className="space-y-1 md:space-y-2">
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-foreground">TokenProof</h1>
        <p className="text-[9px] md:text-xs font-mono tracking-widest uppercase text-muted-foreground">
          COMPLILEDGER ISSUANCE COMPLIANCE ENGINE ON ANCHORAGE DIGITAL
        </p>
        <p className="text-sm text-muted-foreground max-w-3xl">
          Monitor governed asset decisions, proof lineage, and execution readiness through the TokenProof layer that helps Anchorage Digital enforce policy before issuance and movement of value.
        </p>
      </div>

      {/* Search */}
      <div className="flex gap-2 sm:gap-3 max-w-lg">
        <Input
          placeholder="Token ID: 312769"
          value={tokenId}
          onChange={(e) => setTokenId(e.target.value.replace(/\D/g, ""))}
          className="font-mono h-10 bg-card border-border"
          onKeyDown={(e) => e.key === "Enter" && load()}
        />
        <Button onClick={load} disabled={loading || !tokenId || isNaN(Number(tokenId)) || Number(tokenId) <= 0} className="h-10 px-4 sm:px-5">
          {loading ? <Loader2 className="animate-spin h-4 w-4" /> : <><Search className="h-3.5 w-3.5 mr-1.5" /> Verify</>}
        </Button>
      </div>

      {/* Inline Error */}
      {error && (
        <div className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-xs text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {loading && !data && (
        <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
      )}

      {data && (
        <>
          {/* Certification Badge */}
          <div className="flex justify-center">
            <div className={cn("rounded-xl border-2 px-6 sm:px-12 py-4 sm:py-6 flex items-center gap-3 sm:gap-4 transition-all", cfg.border, cfg.bg, cfg.glow)}>
              <Icon className={cn("h-6 w-6 sm:h-8 sm:w-8", cfg.text)} />
              <div className="flex flex-col">
                <span className={cn("text-lg sm:text-2xl font-bold tracking-widest font-mono", cfg.text)}>{cfg.label}</span>
                <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Compliance Status</span>
              </div>
            </div>
          </div>

          {/* Reason Codes */}
          {reasonCodes && reasonCodes.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Why</h2>
              <ReasonBadges codes={reasonCodes} />
            </div>
          )}

          {/* Guided Flow: Evaluate → Certificate → Anchor → On-Chain */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Governed State */}
            <div className="rounded-lg border border-border bg-card p-4 md:p-5 space-y-4 panel-glow">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">Governed State</h3>
              </div>
              {governedState ? (
                <div className="space-y-3">
                  {[
                    { label: "Decision", value: governedState.decision_status, highlight: true },
                    { label: "Policy Version", value: governedState.policy_version },
                    { label: "Snapshot Hash", value: governedState.snapshot_hash, mono: true },
                    { label: "Evaluated At", value: governedState.evaluated_at ? new Date(governedState.evaluated_at).toLocaleString() : "—" },
                    { label: "Anchor Status", value: (governedState.anchor_status || "not_anchored").replace(/_/g, " ") },
                  ].map((item) => (
                    <div key={item.label} className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-0.5 sm:gap-4">
                      <span className="text-[10px] text-muted-foreground uppercase tracking-widest whitespace-nowrap">{item.label}</span>
                      <span className={cn(
                        "text-xs font-mono truncate",
                        item.highlight ? cfg.text + " font-bold uppercase" : "text-foreground",
                        item.mono && "text-[10px]"
                      )}>{item.value}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground">Click Evaluate to produce a governed state.</p>
              )}
              <Button onClick={handleEvaluate} disabled={evaluating} className="w-full" size="sm">
                {evaluating ? <Loader2 className="h-3.5 w-3.5 animate-spin mr-1" /> : <Play className="h-3.5 w-3.5 mr-1" />}
                Evaluate Governed State
              </Button>
            </div>

            {/* On-Chain Record */}
            <div className="rounded-lg border border-border bg-card p-4 md:p-5 space-y-4 panel-glow">
              <div className="flex items-center gap-2">
                <Anchor className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">On-Chain Record</h3>
                {isAnchored && (
                  <span className="ml-auto inline-flex items-center gap-1 rounded border border-certified/30 bg-certified/10 px-2 py-0.5 text-[9px] font-mono font-bold uppercase text-certified">
                    Anchored
                  </span>
                )}
              </div>
              {onchain && isAnchored ? (
                <div className="space-y-3">
                  {[
                    { label: "Anchor Status", value: onchain.anchor_status.replace(/_/g, " ") },
                    { label: "Decision Status", value: onchain.onchain_decision || governedState?.decision_status || "—" },
                    { label: "Registry App ID", value: onchain.registry_app_id?.toString() || "—" },
                    { label: "Transaction ID", value: onchain.transaction_id || "—", mono: true },
                    { label: "Anchored At", value: onchain.timestamp ? new Date(onchain.timestamp).toLocaleString() : "—" },
                    { label: "Policy Version", value: governedState?.policy_version || "—" },
                    { label: "Snapshot Hash", value: governedState?.snapshot_hash || "—", mono: true },
                  ].map((item) => (
                    <div key={item.label} className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-0.5 sm:gap-4">
                      <span className="text-[10px] text-muted-foreground uppercase tracking-widest whitespace-nowrap">{item.label}</span>
                      <RecordValue value={item.value} />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground">
                  {governedState ? "Evaluate first, then anchor the TokenProof decision record." : "No on-chain record yet."}
                </p>
              )}
              <Button onClick={handleAnchor} disabled={anchoring || !governedState} className="w-full" size="sm">
                {anchoring ? <Loader2 className="h-3.5 w-3.5 animate-spin mr-1" /> : <Anchor className="h-3.5 w-3.5 mr-1" />}
                Anchor Decision Record
              </Button>
            </div>
          </div>

          {/* Proof Certificate */}
          {governedState && (
            <div className="space-y-2">
              <h2 className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Proof Certificate</h2>
              <ProofCertificateCard
                data={{
                  tokenId,
                  decisionStatus: governedState.decision_status,
                  policyVersion: governedState.policy_version,
                  snapshotHash: governedState.snapshot_hash,
                  evaluatedAt: governedState.evaluated_at,
                  anchorStatus: governedState.anchor_status,
                  registryAppId: onchain?.registry_app_id?.toString(),
                  transactionId: onchain?.transaction_id,
                }}
              />
            </div>
          )}

          {/* 3-Column: Passport + Graph + Snapshot */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="rounded-lg border border-border bg-card p-4 md:p-5 space-y-4 panel-glow">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground tracking-tight">Token Passport</h3>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Token ID", value: tokenId || "—" },
                  { label: "Product", value: "TokenProof" },
                  { label: "Platform", value: "Anchorage Digital" },
                  { label: "Status", value: data.status },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between items-baseline gap-2">
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wide shrink-0">{item.label}</span>
                    <span className="text-xs font-mono text-foreground truncate">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-4 md:p-5 space-y-4 panel-glow">
              <h3 className="text-sm font-semibold text-foreground tracking-tight">Compliance Graph</h3>
              <div className="flex flex-col items-center gap-0">
                {GRAPH_NODES.map((node, i) => {
                  const match = proofMap.get(node.toLowerCase());
                  const active = match?.active ?? false;
                  return (
                    <div key={node} className="flex flex-col items-center">
                      <div className={cn(
                        "rounded border px-3 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-[11px] font-mono font-medium transition-all text-center",
                        active ? "border-primary/40 bg-primary/10 text-primary shadow-[0_0_12px_-3px_hsl(var(--primary)/0.3)]" : "border-border bg-muted/50 text-muted-foreground"
                      )}>
                        {active && <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary mr-1.5" />}
                        {node}
                      </div>
                      {i < GRAPH_NODES.length - 1 && <div className={cn("w-px h-3", active ? "bg-primary/30" : "bg-border")} />}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-4 md:p-5 space-y-4 panel-glow">
              <h3 className="text-sm font-semibold text-foreground tracking-tight">Proof Snapshot</h3>
              <div className="space-y-3">
                {(data.proofs.length > 0 ? data.proofs : []).map((p, i) => {
                  const verified = p.status === "verified" || p.status === "active";
                  return (
                    <div key={i} className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium capitalize text-foreground">{p.proof_type.replace(/_/g, " ")}</span>
                        <span className={cn("text-[10px] font-mono shrink-0", verified ? "text-certified" : "text-muted-foreground")}>
                          {verified ? "✔ Verified" : "○ Pending"}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-mono">
                        {p.version != null && <span>v{p.version}</span>}
                        {p.issued_at && <span>| {p.issued_at}</span>}
                      </div>
                    </div>
                  );
                })}
                {data.proofs.length === 0 && <p className="text-xs text-muted-foreground">No proofs loaded.</p>}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

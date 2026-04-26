import { useState, useEffect, useCallback } from "react";
import { useMode } from "@/contexts/ModeContext";
import { useSearchParams } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Search, Shield, Award, ExternalLink, Loader2, CheckCircle2, Anchor, FileCheck2, RefreshCw, Play, AlertCircle } from "lucide-react";
import { ProofCertificateCard } from "@/components/ProofCertificateCard";
import { JsonViewer } from "@/components/JsonViewer";
import { api, type PassportData, type OnChainRecord, type GovernedState } from "@/lib/api";
import { Link } from "react-router-dom";

type Status = "certified" | "conditional" | "revoked";

function RecordValue({ value }: { value: string }) {
  return <span className="text-xs font-mono text-foreground truncate">{value}</span>;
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

export default function PassportPage() {
  const { mode } = useMode();
  const [searchParams] = useSearchParams();
  const initialTokenId = searchParams.get("token") || "312769";
  const [tokenId, setTokenId] = useState(initialTokenId);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<PassportData | null>(null);
  const [onchain, setOnchain] = useState<OnChainRecord | null>(null);
  const [anchoring, setAnchoring] = useState(false);
  const [governedState, setGovernedState] = useState<GovernedState | null>(null);
  const [evaluating, setEvaluating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadPassport = useCallback(async () => {
    if (!tokenId) return;
    setLoading(true);
    setError(null);
    try {
      const d = await api.getPassport(Number(tokenId));
      setData(d);
      const [gs, oc] = await Promise.all([
        api.getGovernedState(Number(tokenId)).catch(() => null),
        api.getOnChainState(Number(tokenId)).catch(() => ({ anchor_status: "not_anchored" as const })),
      ]);
      setGovernedState(gs);
      setOnchain(oc);
    } catch (e) {
      setError((e as Error).message || "Failed to load passport");
    } finally {
      setLoading(false);
    }
  }, [tokenId]);

  useEffect(() => {
    if (mode === "protocol" || searchParams.get("token")) loadPassport();
  }, [mode, searchParams, loadPassport]);

  const handleEvaluate = async () => {
    setEvaluating(true);
    setError(null);
    try {
      const state = await api.evaluateGovernedState(Number(tokenId));
      setGovernedState(state);
    } catch (e) {
      setError((e as Error).message || "Evaluation failed");
    } finally {
      setEvaluating(false);
    }
  };

  const handleAnchor = async () => {
    setAnchoring(true);
    setError(null);
    try {
      const result = await api.anchorGovernedState(Number(tokenId));
      setOnchain(result);
      const gs = await api.getGovernedState(Number(tokenId)).catch(() => null);
      if (gs) setGovernedState(gs);
    } catch (e) {
      setError((e as Error).message || "Anchor failed");
    } finally {
      setAnchoring(false);
    }
  };

  const complianceStatus: Status = data?.status ?? "certified";
  const isAnchored = onchain?.anchor_status === "anchored";
  const reasonCodes = (governedState as any)?.reason_codes as string[] | undefined;

  return (
    <div className="container px-4 py-6 md:py-8 space-y-6 md:space-y-8">
      <div>
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-foreground">Token Passport</h1>
        <p className="text-[9px] md:text-xs font-mono tracking-widest uppercase text-muted-foreground mt-1">
          Compliance identity for tokenized assets
        </p>
      </div>

      {(mode === "developer" || !searchParams.get("token")) && (
        <div className="flex gap-2 sm:gap-3 max-w-lg">
          <Input
            placeholder="Token ID: 312769"
            value={tokenId}
            onChange={(e) => setTokenId(e.target.value.replace(/\D/g, ""))}
            className="font-mono h-10 bg-card"
            onKeyDown={(e) => e.key === "Enter" && loadPassport()}
          />
          <Button onClick={loadPassport} disabled={!tokenId || loading} className="h-10 px-4 sm:px-5">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Search className="h-3.5 w-3.5 mr-1.5" /> <span className="hidden sm:inline">View Passport</span><span className="sm:hidden">View</span></>}
          </Button>
        </div>
      )}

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
          {/* Proof Certificate */}
          {governedState && (
            <ProofCertificateCard
              data={{
                tokenId,
                decisionStatus: governedState.decision_status || data.status,
                policyVersion: governedState.policy_version,
                decisionVersion: governedState.decision_engine_version,
                snapshotHash: governedState.snapshot_hash,
                evaluatedAt: governedState.evaluated_at,
                anchorStatus: governedState.anchor_status,
                registryAppId: onchain?.registry_app_id?.toString(),
                transactionId: onchain?.transaction_id,
                expiresAt: data.expires_at,
              }}
            />
          )}

          {/* Reason Codes */}
          {reasonCodes && reasonCodes.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Reason Codes</h2>
              <ReasonBadges codes={reasonCodes} />
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Passport Identity */}
            <div className="rounded-lg border border-border bg-card p-4 md:p-5 space-y-4 panel-glow">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">Passport Identity</h3>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Token ID", value: tokenId },
                  { label: "Product", value: "TokenProof" },
                  { label: "Platform", value: "Anchorage Digital" },
                  { label: "Policy Packs", value: data.policy_packs.join(" + ") },
                  { label: "Expires", value: data.expires_at },
                  { label: "Last Evaluated", value: data.last_evaluated || "—" },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between items-baseline gap-2">
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest shrink-0">{item.label}</span>
                    <span className="text-xs font-mono text-foreground truncate">{item.value}</span>
                  </div>
                ))}
              </div>
              <span className={cn(
                "inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest",
                complianceStatus === "certified" && "border-certified/30 bg-certified/10 text-certified",
                complianceStatus === "conditional" && "border-conditional/30 bg-conditional/10 text-conditional",
                complianceStatus === "revoked" && "border-revoked/30 bg-revoked/10 text-revoked",
              )}>
                <CheckCircle2 className="h-3 w-3" />
                {complianceStatus}
              </span>
            </div>

            {/* Governed State */}
            <div className="rounded-lg border border-border bg-card p-4 md:p-5 space-y-4 panel-glow">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <FileCheck2 className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-semibold text-foreground">Governed State</h3>
                </div>
                <Link to="/governance">
                  <Button variant="ghost" size="sm" className="text-[10px] h-6 px-2">
                    <ExternalLink className="h-3 w-3 mr-1" /> Full View
                  </Button>
                </Link>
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
                        item.highlight
                          ? (governedState.decision_status === "certified" ? "text-certified" : governedState.decision_status === "conditional" ? "text-conditional" : "text-revoked") + " font-bold uppercase"
                          : "text-foreground",
                        item.mono && "text-[10px]"
                      )}>{item.value}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground">No governed state. Click Evaluate.</p>
              )}
              <Button onClick={handleEvaluate} disabled={evaluating} className="w-full" size="sm">
                {evaluating ? <Loader2 className="h-3.5 w-3.5 animate-spin mr-1" /> : <Play className="h-3.5 w-3.5 mr-1" />}
                Evaluate
              </Button>
            </div>

            {/* On-Chain Proof Record */}
            <div className="rounded-lg border border-border bg-card p-4 md:p-5 space-y-4 panel-glow">
              <div className="flex items-center gap-2 flex-wrap">
                <Anchor className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">On-Chain Proof Record</h3>
                {isAnchored && (
                  <span className="ml-auto inline-flex items-center gap-1 rounded border border-certified/30 bg-certified/10 px-2 py-0.5 text-[9px] font-mono font-bold uppercase text-certified">
                    Anchored
                  </span>
                )}
              </div>
              {onchain ? (
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-0.5 sm:gap-4">
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Anchor Status</span>
                    <span className="text-xs font-mono text-foreground">{onchain.anchor_status.replace(/_/g, " ")}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-0.5 sm:gap-4">
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Registry App ID</span>
                    {onchain.registry_app_id ? <RecordValue value={onchain.registry_app_id.toString()} /> : <span className="text-xs font-mono text-foreground">—</span>}
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-0.5 sm:gap-4">
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Transaction ID</span>
                    {onchain.transaction_id ? <RecordValue value={onchain.transaction_id} /> : <span className="text-xs font-mono text-foreground">—</span>}
                  </div>
                  {[
                    { label: "Anchored At", value: onchain.timestamp ? new Date(onchain.timestamp).toLocaleString() : "—" },
                    { label: "Decision Status", value: onchain.onchain_decision || governedState?.decision_status || "—" },
                    { label: "Policy Version", value: governedState?.policy_version || "—" },
                    { label: "Snapshot Hash", value: governedState?.snapshot_hash || "—", mono: true },
                  ].map((item) => (
                    <div key={item.label} className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-0.5 sm:gap-4">
                      <span className="text-[10px] text-muted-foreground uppercase tracking-widest whitespace-nowrap">{item.label}</span>
                      <span className={cn("text-xs font-mono text-foreground truncate", item.mono && "text-[10px]")}>{item.value}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground">No on-chain record.</p>
              )}
              <Button onClick={handleAnchor} disabled={anchoring || !governedState} className="w-full" size="sm">
                {anchoring ? <Loader2 className="h-3.5 w-3.5 animate-spin mr-1" /> : <Anchor className="h-3.5 w-3.5 mr-1" />}
                Anchor Decision Record
              </Button>
            </div>
          </div>

          {/* Compliance Evidence */}
          <div className="rounded-lg border border-border bg-card p-4 md:p-5 space-y-3 panel-glow">
            <h3 className="text-sm font-semibold text-foreground tracking-tight">Compliance Evidence</h3>
            {data.proofs.length === 0 && <p className="text-xs text-muted-foreground">No proofs found.</p>}
            {data.proofs.map((proof, i) => {
              const verified = proof.status === "verified" || proof.status === "active";
              return (
                <div key={i} className="flex items-center justify-between text-xs py-1.5 border-b border-border last:border-0 gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={cn("h-1.5 w-1.5 rounded-full shrink-0", verified ? "bg-certified" : "bg-muted-foreground")} />
                    <span className="text-foreground capitalize truncate">{proof.proof_type.replace(/_/g, " ")}</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 text-[10px] text-muted-foreground font-mono shrink-0">
                    <span>v{proof.version}</span>
                    <span className="hidden sm:inline">{proof.issued_at}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Developer mode: raw JSON */}
          {mode === "developer" && governedState && (
            <div className="space-y-2">
              <h2 className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Raw Governed State</h2>
              <JsonViewer data={governedState} />
            </div>
          )}
          {mode === "developer" && onchain && isAnchored && (
            <div className="space-y-2">
              <h2 className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Raw On-Chain Record</h2>
              <JsonViewer data={onchain} />
            </div>
          )}
        </>
      )}
    </div>
  );
}

import { useState, useCallback, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Search, Loader2, Shield, Clock, RefreshCw, Play, Anchor } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { api, type GovernedState } from "@/lib/api";

interface StateHistoryEvent {
  decision_status: string;
  evaluated_at: string;
  policy_version: string;
  decision_engine_version?: string;
  snapshot_hash: string;
  anchor_status: string;
}

const statusColor = (s: string) => {
  if (s === "certified") return "text-certified";
  if (s === "conditional") return "text-conditional";
  return "text-revoked";
};

const statusDot = (s: string) => {
  if (s === "certified") return "bg-certified";
  if (s === "conditional") return "bg-conditional";
  return "bg-revoked";
};

const anchorBadge = (s: string) => {
  if (s === "anchored") return "border-certified/30 text-certified bg-certified/10";
  if (s === "pending") return "border-conditional/30 text-conditional bg-conditional/10";
  return "border-border text-muted-foreground bg-muted/30";
};

interface ProofInState {
  proof_type: string;
  proof_hash: string;
  version: number;
  issued_at: string;
  status: string;
}

interface FullGovernedState extends GovernedState {
  proofs?: ProofInState[];
}

export default function GovernancePage() {
  const { toast } = useToast();
  const [tokenId, setTokenId] = useState("312769");
  const [loading, setLoading] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [state, setState] = useState<FullGovernedState | null>(null);
  const [history, setHistory] = useState<StateHistoryEvent[]>([]);

  const loadState = useCallback(async () => {
    const id = Number(tokenId);
    if (!id || id <= 0) return;
    setLoading(true);
    try {
      const [s, h, proofs] = await Promise.all([
        api.getGovernedState(id).catch(() => null),
        api.getStateHistory(id).catch(() => []),
        api.getLatestProofs(id).catch(() => []),
      ]);

      if (s) {
        setState({
          ...s,
          proofs: proofs.map((p) => ({
            proof_type: p.proof_type,
            proof_hash: p.proof_hash,
            version: p.version,
            issued_at: p.issued_at,
            status: p.status,
          })),
        });
      } else {
        const decision = await api.getDecision(id).catch(() => null);
        if (decision) {
          const snapshotStr = JSON.stringify(decision.proof_snapshot || {});
          const hash = "0x" + Math.abs(Array.from(new TextEncoder().encode(snapshotStr))
            .reduce((h, b) => ((h << 5) - h + b) | 0, 0)).toString(16).padStart(8, "0");
          setState({
            decision_status: decision.status,
            evaluated_at: new Date().toISOString(),
            policy_version: decision.policy_packs.join(", ") || "v1.0",
            snapshot_hash: hash,
            anchor_status: "not_anchored",
            proofs: proofs.map((p) => ({
              proof_type: p.proof_type,
              proof_hash: p.proof_hash,
              version: p.version,
              issued_at: p.issued_at,
              status: p.status,
            })),
          });
        } else {
          toast({ title: "No data found", description: "Token not found or no state available.", variant: "destructive" });
        }
      }
      setHistory(Array.isArray(h) ? h : []);
    } catch (e: unknown) {
      toast({ title: "Failed to load state", description: (e as Error).message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, [tokenId, toast]);

  useEffect(() => { loadState(); }, []);

  const handleEvaluate = useCallback(async () => {
    const id = Number(tokenId);
    if (!id || id <= 0) return;
    setEvaluating(true);
    try {
      const result = await api.evaluateGovernedState(id);
      setState((prev) => prev ? { ...prev, ...result } : { ...result, proofs: [] });
      toast({ title: "State evaluated", description: `Status: ${result.decision_status}` });
      const h = await api.getStateHistory(id).catch(() => []);
      setHistory(Array.isArray(h) ? h : []);
    } catch (e: unknown) {
      toast({ title: "Evaluation failed", description: (e as Error).message, variant: "destructive" });
    } finally {
      setEvaluating(false);
    }
  }, [tokenId, toast]);

  return (
    <div className="container px-4 py-6 md:py-8 space-y-6 md:space-y-8">
      <div>
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-foreground">Proof State Governance</h1>
        <p className="text-[9px] md:text-xs font-mono tracking-widest uppercase text-muted-foreground mt-1">
          Evaluate, record, and verify authoritative proof states
        </p>
      </div>

      {/* Search + Actions */}
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 max-w-2xl">
        <Input
          placeholder="Enter Token ID"
          value={tokenId}
          onChange={(e) => setTokenId(e.target.value.replace(/\D/g, ""))}
          className="font-mono h-10 bg-card flex-1"
          onKeyDown={(e) => e.key === "Enter" && loadState()}
        />
        <div className="flex gap-2">
          <Button onClick={loadState} disabled={!tokenId || loading} className="h-10 px-4 sm:px-5 flex-1 sm:flex-none">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Search className="h-3.5 w-3.5 mr-1.5" /> Load</>}
          </Button>
          <Button onClick={handleEvaluate} disabled={!tokenId || evaluating} variant="outline" className="h-10 px-4 sm:px-5 border-secondary/30 text-secondary hover:bg-secondary/10 flex-1 sm:flex-none">
            {evaluating ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Play className="h-3.5 w-3.5 mr-1.5" /> Evaluate</>}
          </Button>
          <Button onClick={loadState} disabled={!tokenId || loading} variant="outline" className="h-10 px-4 sm:px-5 flex-1 sm:flex-none">
            <RefreshCw className="h-3.5 w-3.5 mr-1.5" /> Refresh
          </Button>
        </div>
      </div>

      {loading && !state && (
        <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
      )}

      {state && (
        <>
          {/* Two-column → stacks on mobile */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Governed State Summary */}
            <div className="rounded-lg border border-border bg-card p-4 md:p-5 space-y-4 panel-glow">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">Governed State</h3>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Decision Status", value: state.decision_status, highlight: true },
                  { label: "Evaluated At", value: state.evaluated_at ? new Date(state.evaluated_at).toLocaleString() : "—" },
                  { label: "Policy Version", value: state.policy_version || "—" },
                  { label: "Decision Engine Version", value: state.decision_engine_version || "—" },
                  { label: "Proof Snapshot Hash", value: state.snapshot_hash || "—", mono: true },
                  { label: "Anchor Status", value: (state.anchor_status || "not_anchored").replace(/_/g, " ") },
                  { label: "Registry App ID", value: state.registry_app_id?.toString() || "—" },
                  { label: "Transaction ID", value: state.transaction_id || "—", mono: true },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-0.5 sm:gap-4">
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest whitespace-nowrap">{item.label}</span>
                    <span className={cn(
                      "text-xs font-mono truncate",
                      item.highlight ? statusColor(state.decision_status) + " font-bold uppercase" : "text-foreground",
                      item.mono && "text-[10px]"
                    )}>
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Authoritative Proof Snapshot */}
            <div className="rounded-lg border border-border bg-card p-4 md:p-5 space-y-4 panel-glow">
              <div className="flex items-center gap-2">
                <Anchor className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">Authoritative Proof Snapshot</h3>
              </div>
              <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">
                Exact proof set used for evaluation
              </p>
              {(!state.proofs || state.proofs.length === 0) && (
                <p className="text-xs text-muted-foreground py-4">No proofs in snapshot.</p>
              )}
              <div className="space-y-2">
                {(state.proofs || []).map((p, i) => {
                  const verified = p.status === "verified" || p.status === "active";
                  return (
                    <div key={i} className="rounded border border-border bg-background/50 p-3 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className={cn("h-2 w-2 rounded-full shrink-0", verified ? "bg-certified" : "bg-muted-foreground")} />
                          <span className="text-xs font-medium text-foreground capitalize truncate">{p.proof_type.replace(/_/g, " ")}</span>
                        </div>
                        <span className={cn(
                          "text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded border shrink-0",
                          verified ? "border-certified/30 text-certified" : "border-muted-foreground/30 text-muted-foreground"
                        )}>{p.status}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-[10px] font-mono text-muted-foreground">
                        <span>v{p.version}</span>
                        <span>{p.issued_at}</span>
                        <span className="truncate max-w-[120px] sm:max-w-[160px]">{p.proof_hash}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* State Timeline */}
          <div className="rounded-lg border border-border bg-card p-4 md:p-5 space-y-4 panel-glow">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">State Timeline</h3>
            </div>
            <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">
              How authoritative proof state changed over time
            </p>
            {history.length === 0 ? (
              <p className="text-xs text-muted-foreground py-4">No history available yet. Evaluate state to create the first entry.</p>
            ) : (
              <div className="relative pl-6 space-y-4">
                <div className="absolute left-2 top-1 bottom-1 w-px bg-border" />
                {history.map((evt, i) => (
                  <div key={i} className="relative">
                    <div className={cn(
                      "absolute -left-4 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background",
                      statusDot(evt.decision_status)
                    )} />
                    <div className="rounded border border-border bg-background/50 p-3 space-y-1">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                        <span className={cn("text-xs font-bold uppercase", statusColor(evt.decision_status))}>
                          {evt.decision_status}
                        </span>
                        <span className="text-[10px] text-muted-foreground font-mono">
                          {new Date(evt.evaluated_at).toLocaleString()}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-[10px] font-mono text-muted-foreground">
                        <span>Policy: {evt.policy_version}</span>
                        <span className="truncate max-w-[140px] sm:max-w-[180px]">Hash: {evt.snapshot_hash}</span>
                        <span className={cn(
                          "px-1.5 py-0.5 rounded border text-[9px] font-bold uppercase",
                          anchorBadge(evt.anchor_status)
                        )}>
                          {(evt.anchor_status || "not_anchored").replace(/_/g, " ")}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {!state && !loading && (
        <div className="text-center py-12 sm:py-16 space-y-3">
          <Shield className="h-8 w-8 text-muted-foreground mx-auto" />
          <p className="text-sm text-muted-foreground">Enter a Token ID to view its governed proof state.</p>
          <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest max-w-md mx-auto">
            TokenProof surfaces authoritative, reproducible, and time-bound proof states within the CompliLedger layer.
          </p>
        </div>
      )}
    </div>
  );
}

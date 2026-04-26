import { useState, useCallback, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import type { Proof, TimelineEvent } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Search, Anchor, FileCheck2, Award } from "lucide-react";
import { generateCertificateId } from "@/components/ProofCertificateCard";
import { cn } from "@/lib/utils";

const PROOF_TYPES = [
  "reserve_attestation",
  "custodian_letter",
  "issuer_disclosure",
  "issuer_identity",
  "asset_classification",
  "reward_policy",
];

export default function TimelinePage() {
  const { toast } = useToast();
  const [tokenId, setTokenId] = useState("312769");
  const [loading, setLoading] = useState(false);
  const [events, setEvents] = useState<TimelineEvent[]>([]);

  const loadTimeline = useCallback(async () => {
    if (!tokenId) return;
    setLoading(true);
    setEvents([]);
    try {
      const [histories, stateHistory, anchorHistory] = await Promise.all([
        Promise.all(
          PROOF_TYPES.map((pt) =>
            api.getProofHistory(Number(tokenId), pt).catch(() => [] as Proof[])
          )
        ),
        api.getStateHistory(Number(tokenId)).catch(() => []),
        api.getAnchorHistory(Number(tokenId)).catch(() => []),
      ]);

      const allEvents: TimelineEvent[] = [];

      histories.flat().forEach((p) => {
        allEvents.push({
          type: "proof",
          label: p.proof_type.replace(/_/g, " "),
          timestamp: p.issued_at,
          detail: `v${p.version} · ${p.proof_hash.slice(0, 16)}…`,
          status: p.status,
          version: p.version,
        });
      });

      stateHistory.forEach((s) => {
        allEvents.push({
          type: "decision",
          label: "State Evaluation",
          timestamp: s.evaluated_at,
          detail: `${s.decision_status.toUpperCase()} · Policy ${s.policy_version} · ${s.snapshot_hash.slice(0, 12)}…`,
          status: s.decision_status,
        });
      });

      anchorHistory.forEach((a) => {
        if (a.timestamp) {
          allEvents.push({
            type: "decision",
            label: "On-Chain Anchor",
            timestamp: a.timestamp,
            detail: `${a.anchor_status} · App ${a.registry_app_id || "—"} · ${a.transaction_id?.slice(0, 12) || "—"}…`,
            status: a.anchor_status,
          });
        }
      });

      try {
        const dec = await api.getDecision(Number(tokenId));
        const certId = generateCertificateId(tokenId, dec.expires_at);
        allEvents.push({
          type: "decision",
          label: "Certificate Issued",
          timestamp: new Date().toISOString(),
          detail: `${certId} · ${dec.status.toUpperCase()} · ${dec.policy_packs.join(", ")}`,
          status: dec.status,
        });
      } catch { /* no decision */ }

      allEvents.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
      setEvents(allEvents);

      if (allEvents.length === 0) {
        toast({ title: "No history", description: "No proof history found for this token." });
      }
    } catch (e: unknown) {
      toast({ title: "Failed to load timeline", description: (e as Error).message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, [tokenId, toast]);

  useEffect(() => { loadTimeline(); }, []);

  const getEventIcon = (event: TimelineEvent) => {
    if (event.label === "On-Chain Anchor") return <Anchor className="h-2.5 w-2.5" />;
    if (event.label === "State Evaluation") return <FileCheck2 className="h-2.5 w-2.5" />;
    if (event.label === "Certificate Issued") return <Award className="h-2.5 w-2.5" />;
    return null;
  };

  return (
    <div className="container px-4 py-6 md:py-8 space-y-6 md:space-y-8">
      <div>
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-foreground">Proof Timeline</h1>
        <p className="text-[9px] md:text-xs font-mono tracking-widest uppercase text-muted-foreground mt-1">
          Lifecycle of proof generation, state governance, and on-chain anchoring
        </p>
      </div>

      <div className="flex gap-2 sm:gap-3 max-w-lg">
        <Input
          placeholder="Token ID: 312769"
          value={tokenId}
          onChange={(e) => setTokenId(e.target.value.replace(/\D/g, ""))}
          className="font-mono h-10 bg-card"
          onKeyDown={(e) => e.key === "Enter" && loadTimeline()}
        />
        <Button onClick={loadTimeline} disabled={loading || !tokenId} className="h-10 px-4 sm:px-5">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Search className="h-3.5 w-3.5 mr-1.5" /> Load</>}
        </Button>
      </div>

      {loading && (
        <div className="flex justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      )}

      {/* Horizontal Timeline — desktop; Vertical — mobile */}
      {!loading && events.length > 0 && (
        <div className="space-y-6">
          {/* Desktop: horizontal scroll */}
          <div className="hidden md:block relative overflow-x-auto pb-4">
            <div className="flex items-start gap-0 min-w-max px-4">
              {events.map((event, i) => {
                const isDecision = event.type === "decision";
                const isAnchor = event.label === "On-Chain Anchor";
                const isStateEval = event.label === "State Evaluation";
                const isCertificate = event.label === "Certificate Issued";
                const dateStr = new Date(event.timestamp).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
                return (
                  <div key={i} className="flex items-start">
                    <div className="flex flex-col items-center w-44">
                      <span className="text-[10px] font-mono text-muted-foreground mb-2">{dateStr}</span>
                      <div
                        className={cn(
                          "h-4 w-4 rounded-full border-2 z-10 flex items-center justify-center",
                          isCertificate
                            ? "border-secondary bg-secondary shadow-[0_0_12px_hsl(var(--secondary)/0.5)]"
                            : isAnchor
                            ? "border-secondary bg-secondary shadow-[0_0_10px_hsl(var(--secondary)/0.4)]"
                            : isStateEval
                            ? "border-primary bg-primary/80 shadow-[0_0_8px_hsl(var(--primary)/0.3)]"
                            : isDecision
                            ? "border-primary bg-primary shadow-[0_0_10px_hsl(var(--primary)/0.4)]"
                            : "border-secondary bg-secondary/80"
                        )}
                      >
                        {getEventIcon(event)}
                      </div>
                      <div className="w-px h-4 bg-border" />
                      <div
                        className={cn(
                          "rounded border px-3 py-2 text-center max-w-[160px]",
                          isCertificate
                            ? "border-secondary/40 bg-secondary/10"
                            : isAnchor
                            ? "border-secondary/30 bg-secondary/10"
                            : isStateEval
                            ? "border-primary/20 bg-primary/5"
                            : isDecision
                            ? "border-primary/30 bg-primary/10"
                            : "border-border bg-card"
                        )}
                      >
                        <p className={cn(
                          "text-[11px] font-medium capitalize",
                          isAnchor ? "text-secondary" : isDecision ? "text-primary" : "text-foreground"
                        )}>
                          {event.label}
                        </p>
                        <p className="text-[9px] font-mono text-muted-foreground mt-1 break-all">{event.detail}</p>
                      </div>
                    </div>
                    {i < events.length - 1 && (
                      <div className="flex items-center mt-[26px]">
                        <div className="w-8 h-px bg-border" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile: vertical timeline */}
          <div className="md:hidden relative pl-6 space-y-4">
            <div className="absolute left-2 top-1 bottom-1 w-px bg-border" />
            {events.map((event, i) => {
              const isAnchor = event.label === "On-Chain Anchor";
              const isDecision = event.type === "decision";
              const dateStr = new Date(event.timestamp).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
              return (
                <div key={i} className="relative">
                  <div className={cn(
                    "absolute -left-4 top-1.5 h-3 w-3 rounded-full border-2 border-background flex items-center justify-center",
                    isAnchor ? "bg-secondary" : isDecision ? "bg-primary" : "bg-secondary/80"
                  )} />
                  <div className={cn(
                    "rounded border p-3 space-y-1",
                    isAnchor ? "border-secondary/30 bg-secondary/10" : isDecision ? "border-primary/20 bg-primary/5" : "border-border bg-card"
                  )}>
                    <div className="flex items-center justify-between gap-2">
                      <span className={cn(
                        "text-xs font-medium capitalize",
                        isAnchor ? "text-secondary" : isDecision ? "text-primary" : "text-foreground"
                      )}>
                        {event.label}
                      </span>
                      <span className="text-[10px] font-mono text-muted-foreground shrink-0">{dateStr}</span>
                    </div>
                    <p className="text-[9px] font-mono text-muted-foreground break-all">{event.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {!loading && events.length === 0 && tokenId && (
        <p className="text-sm text-muted-foreground text-center py-8">Enter a Token ID and click Load to view the proof timeline.</p>
      )}
    </div>
  );
}

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StatusBadge } from "@/components/StatusBadge";
import { JsonViewer } from "@/components/JsonViewer";
import { api, type Decision } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { useMode } from "@/contexts/ModeContext";
import { Navigate } from "react-router-dom";
import { Loader2, Send, ShieldCheck } from "lucide-react";

const PROOF_TYPES = [
  "issuer_identity",
  "reserve_attestation",
  "custodian_letter",
  "asset_classification",
] as const;

export default function SubmitProofPage() {
  const { mode } = useMode();
  const { toast } = useToast();
  const [tokenId, setTokenId] = useState("");
  const [proofType, setProofType] = useState("");
  const [proofHash, setProofHash] = useState("");
  const [metadata, setMetadata] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [decision, setDecision] = useState<Decision | null>(null);
  const [loadingDecision, setLoadingDecision] = useState(false);

  if (mode !== "developer") {
    return <Navigate to="/protocol" replace />;
  }

  const handleSubmit = async () => {
    if (!tokenId || !proofType || !proofHash) {
      toast({ title: "Missing fields", description: "Token ID, proof type, and proof hash are required.", variant: "destructive" });
      return;
    }
    if (!/^[a-fA-F0-9]{64}$/.test(proofHash)) {
      toast({ title: "Invalid proof hash", description: "Must be exactly 64 hex characters.", variant: "destructive" });
      return;
    }
    let parsedMeta: Record<string, unknown> | undefined;
    if (metadata.trim()) {
      try {
        parsedMeta = JSON.parse(metadata);
      } catch {
        toast({ title: "Invalid JSON", description: "Metadata must be valid JSON.", variant: "destructive" });
        return;
      }
    }

    setSubmitting(true);
    try {
      const result = await api.createProof({
        token_id: Number(tokenId),
        proof_type: proofType,
        proof_hash: proofHash,
        metadata: parsedMeta,
      });
      toast({ title: "Proof submitted", description: `Version: ${result.version}` });

      // Refresh decision
      setLoadingDecision(true);
      try {
        const d = await api.getDecision(Number(tokenId));
        setDecision(d);
      } catch {
        // decision may not exist yet
      } finally {
        setLoadingDecision(false);
      }
    } catch (e: unknown) {
      toast({ title: "Submission failed", description: (e as Error).message, variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-8 space-y-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Submit Proof</h1>
        <p className="text-xs font-mono tracking-widest uppercase text-muted-foreground mt-1">
          Developer Mode · POST /v1/proofs
        </p>
      </div>

      <div className="rounded-lg border border-border bg-card p-6 space-y-5 panel-glow">
        <div className="space-y-1.5">
          <Label className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Token ID</Label>
          <Input
            placeholder="e.g. 312769"
            value={tokenId}
            onChange={(e) => setTokenId(e.target.value.replace(/\D/g, ""))}
            className="font-mono bg-background"
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Proof Type</Label>
          <Select value={proofType} onValueChange={setProofType}>
            <SelectTrigger className="bg-background">
              <SelectValue placeholder="Select proof type" />
            </SelectTrigger>
            <SelectContent>
              {PROOF_TYPES.map((t) => (
                <SelectItem key={t} value={t}>
                  {t.replace(/_/g, " ")}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Proof Hash</Label>
          <Input
            placeholder="64-character hex hash"
            value={proofHash}
            onChange={(e) => setProofHash(e.target.value)}
            maxLength={64}
            className="font-mono text-xs bg-background"
          />
          <p className="text-[10px] text-muted-foreground font-mono">{proofHash.length}/64</p>
        </div>

        <div className="space-y-1.5">
          <Label className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Metadata (JSON)</Label>
          <Textarea
            placeholder='{"key": "value"}'
            value={metadata}
            onChange={(e) => setMetadata(e.target.value)}
            className="font-mono text-xs min-h-[100px] bg-background"
          />
        </div>

        <Button onClick={handleSubmit} disabled={submitting} className="w-full">
          {submitting ? <Loader2 className="animate-spin h-4 w-4" /> : <Send className="h-4 w-4 mr-1.5" />}
          Submit Proof
        </Button>
      </div>

      {(decision || loadingDecision) && (
        <div className="rounded-lg border border-border bg-card p-6 space-y-4 panel-glow">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-secondary" />
            <h3 className="text-sm font-semibold text-foreground tracking-tight">Decision Result</h3>
          </div>
          {loadingDecision ? (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Loader2 className="animate-spin h-3 w-3" /> Fetching decision…
            </div>
          ) : decision ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-muted-foreground">Status:</span>
                <StatusBadge status={decision.status} />
              </div>
              <div className="text-xs space-y-1 font-mono text-muted-foreground">
                <div>Expires: {decision.expires_at}</div>
                <div>Policy Packs: {decision.policy_packs.join(", ")}</div>
              </div>
              <JsonViewer data={decision.proof_snapshot} />
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

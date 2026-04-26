import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { JsonViewer } from "@/components/JsonViewer";
import { api, getApiKey, type GovernedState, type OnChainRecord } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Send, Play, Anchor, AlertTriangle, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const PROOF_TYPES = [
  "reserve_attestation", "custodian_letter", "issuer_disclosure",
  "issuer_identity", "asset_classification", "reward_policy", "other",
];

const API_ENDPOINTS = [
  { method: "POST", path: "/v1/proofs", desc: "Submit proof" },
  { method: "GET", path: "/v1/proofs/{token_id}", desc: "Get proofs" },
  { method: "POST", path: "/v1/state/{token_id}/evaluate", desc: "Evaluate state" },
  { method: "POST", path: "/v1/state/{token_id}/anchor", desc: "Anchor state" },
  { method: "GET", path: "/v1/state/{token_id}", desc: "Get governed state" },
  { method: "GET", path: "/v1/decision/{token_id}", desc: "Decision" },
  { method: "GET", path: "/v1/certificates/{token_id}", desc: "Certificate" },
];

export function DeveloperDashboard() {
  const { toast } = useToast();
  const [tokenId, setTokenId] = useState("");
  const [proofType, setProofType] = useState("");
  const [proofHash, setProofHash] = useState("");
  const [metadata, setMetadata] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [anchoring, setAnchoring] = useState(false);
  const [evaluateResult, setEvaluateResult] = useState<GovernedState | null>(null);
  const [anchorResult, setAnchorResult] = useState<OnChainRecord | null>(null);
  const [error, setError] = useState<string | null>(null);

  const hasApiKey = !!getApiKey();

  const handleSubmitProof = async () => {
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
      try { parsedMeta = JSON.parse(metadata); } catch {
        toast({ title: "Invalid JSON", description: "Metadata must be valid JSON.", variant: "destructive" });
        return;
      }
    }
    setSubmitting(true);
    setError(null);
    try {
      const result = await api.createProof({ token_id: Number(tokenId), proof_type: proofType, proof_hash: proofHash, metadata: parsedMeta });
      toast({ title: "Proof submitted", description: `Version: ${result.version}` });
    } catch (e) {
      setError((e as Error).message);
    } finally { setSubmitting(false); }
  };

  const handleEvaluate = async () => {
    if (!tokenId) return;
    setEvaluating(true);
    setError(null);
    setEvaluateResult(null);
    try {
      const result = await api.evaluateGovernedState(Number(tokenId));
      setEvaluateResult(result);
    } catch (e) {
      setError((e as Error).message);
    } finally { setEvaluating(false); }
  };

  const handleAnchor = async () => {
    if (!tokenId) return;
    setAnchoring(true);
    setError(null);
    setAnchorResult(null);
    try {
      const result = await api.anchorGovernedState(Number(tokenId));
      setAnchorResult(result);
    } catch (e) {
      setError((e as Error).message);
    } finally { setAnchoring(false); }
  };

  return (
    <div className="container px-4 py-6 md:py-8 space-y-6 md:space-y-8">
      <div>
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-foreground">Developer Console</h1>
        <p className="text-[9px] md:text-xs font-mono tracking-widest uppercase text-muted-foreground mt-1">
          Explore TokenProof decisioning and CompliLedger attestation workflows
        </p>
      </div>

      {!hasApiKey && (
        <div className="flex items-start sm:items-center gap-2 rounded-lg border border-conditional/30 bg-conditional/5 px-4 py-3 text-xs text-conditional">
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 sm:mt-0" />
          <span>Local development mode is active. Optional local key can still be set with <code className="font-mono text-[10px] bg-muted px-1 py-0.5 rounded">VITE_API_KEY</code>.</span>
        </div>
      )}

      {error && (
        <div className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-xs text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left: Token ID + Submit + Evaluate + Anchor */}
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-lg border border-border bg-card p-4 md:p-5 space-y-4 panel-glow">
            <h3 className="text-sm font-semibold text-foreground tracking-tight">Token ID</h3>
            <Input placeholder="e.g. 312769" value={tokenId} onChange={(e) => setTokenId(e.target.value.replace(/\D/g, ""))} className="font-mono bg-background" />
          </div>

          {/* Evaluate Governed State */}
          <div className="rounded-lg border border-border bg-card p-4 md:p-5 space-y-4 panel-glow">
            <h3 className="text-sm font-semibold text-foreground tracking-tight">Evaluate Governed State</h3>
            <p className="text-[10px] font-mono text-muted-foreground">Run the TokenProof decision flow for a governed asset and inspect the resulting policy outcome.</p>
            <Button onClick={handleEvaluate} disabled={evaluating || !tokenId} className="w-full">
              {evaluating ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Play className="h-4 w-4 mr-1.5" /> Evaluate</>}
            </Button>
            {evaluateResult && (
              <div className="space-y-2">
                <h4 className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Raw Response</h4>
                <JsonViewer data={evaluateResult} />
              </div>
            )}
          </div>

          {/* Anchor Decision Record */}
          <div className="rounded-lg border border-border bg-card p-4 md:p-5 space-y-4 panel-glow">
            <h3 className="text-sm font-semibold text-foreground tracking-tight">Anchor Decision Record</h3>
            <p className="text-[10px] font-mono text-muted-foreground">Create an anchored record representing the operator-visible compliance decision and its proof trail.</p>
            <Button onClick={handleAnchor} disabled={anchoring || !tokenId} className="w-full">
              {anchoring ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Anchor className="h-4 w-4 mr-1.5" /> Anchor</>}
            </Button>
            {anchorResult && (
              <div className="space-y-2">
                <h4 className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Raw Response</h4>
                <JsonViewer data={anchorResult} />
              </div>
            )}
          </div>

          {/* Submit Proof */}
          <div className="rounded-lg border border-border bg-card p-4 md:p-5 space-y-4 panel-glow">
            <h3 className="text-sm font-semibold text-foreground tracking-tight">Submit Proof</h3>
            <div className="space-y-1.5">
              <Label className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Proof Type</Label>
              <Select value={proofType} onValueChange={setProofType}>
                <SelectTrigger className="bg-background"><SelectValue placeholder="Select proof type" /></SelectTrigger>
                <SelectContent>
                  {PROOF_TYPES.map((t) => (<SelectItem key={t} value={t}>{t.replace(/_/g, " ")}</SelectItem>))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Proof Hash</Label>
              <Input placeholder="64-character hex hash" value={proofHash} onChange={(e) => setProofHash(e.target.value)} maxLength={64} className="font-mono text-xs bg-background" />
              <p className="text-[10px] text-muted-foreground font-mono">{proofHash.length}/64</p>
            </div>
            <div className="space-y-1.5">
              <Label className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Metadata (JSON)</Label>
              <Textarea placeholder='{"key": "value"}' value={metadata} onChange={(e) => setMetadata(e.target.value)} className="font-mono text-xs min-h-[80px] bg-background" />
            </div>
            <Button onClick={handleSubmitProof} disabled={submitting} className="w-full">
              {submitting ? <Loader2 className="animate-spin h-4 w-4" /> : <Send className="h-4 w-4 mr-1.5" />} Submit Proof
            </Button>
          </div>
        </div>

        {/* Right: API Reference */}
        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-card p-4 md:p-5 space-y-3 panel-glow">
            <h3 className="text-sm font-semibold text-foreground tracking-tight">Integration Reference</h3>
            {API_ENDPOINTS.map((ep) => (
              <div key={ep.path + ep.method} className="flex items-center gap-2">
                <span className={cn(
                  "text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border shrink-0",
                  ep.method === "POST" ? "text-secondary border-secondary/30 bg-secondary/10" : "text-certified border-certified/30 bg-certified/10"
                )}>
                  {ep.method}
                </span>
                <code className="text-[10px] sm:text-[11px] font-mono text-muted-foreground truncate">{ep.path}</code>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { JsonViewer } from "@/components/JsonViewer";
import { api, type Proof } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Search, History, ArrowLeft } from "lucide-react";

export default function Proofs() {
  const { toast } = useToast();
  const [tokenId, setTokenId] = useState("");
  const [loading, setLoading] = useState(false);
  const [proofs, setProofs] = useState<Proof[] | null>(null);

  const [historyType, setHistoryType] = useState<string | null>(null);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [history, setHistory] = useState<Proof[] | null>(null);

  const fetchProofs = async () => {
    if (!tokenId) return;
    setLoading(true);
    setProofs(null);
    setHistoryType(null);
    setHistory(null);
    try {
      const data = await api.getProofs(Number(tokenId));
      setProofs(data);
    } catch (e: unknown) {
      toast({ title: "Failed to load proofs", description: (e as Error).message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const fetchHistory = async (proofType: string) => {
    setHistoryType(proofType);
    setHistoryLoading(true);
    setHistory(null);
    try {
      const data = await api.getProofHistory(Number(tokenId), proofType);
      setHistory(data);
    } catch (e: unknown) {
      toast({ title: "Failed to load history", description: (e as Error).message, variant: "destructive" });
    } finally {
      setHistoryLoading(false);
    }
  };

  return (
    <div className="container max-w-2xl py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Proof Viewer</h1>
        <p className="text-sm text-muted-foreground mt-1">View the latest proofs for a token.</p>
      </div>

      <div className="flex gap-2">
        <div className="flex-1 space-y-1.5">
          <Label htmlFor="proof-token">Token ID</Label>
          <Input
            id="proof-token"
            placeholder="e.g. 312769"
            value={tokenId}
            onChange={(e) => setTokenId(e.target.value.replace(/\D/g, ""))}
            className="font-mono"
            onKeyDown={(e) => e.key === "Enter" && fetchProofs()}
          />
        </div>
        <div className="flex items-end">
          <Button onClick={fetchProofs} disabled={loading || !tokenId}>
            {loading ? <Loader2 className="animate-spin" /> : <Search />}
            Lookup
          </Button>
        </div>
      </div>

      {/* History view */}
      {historyType && (
        <div className="space-y-4">
          <Button variant="ghost" size="sm" onClick={() => { setHistoryType(null); setHistory(null); }}>
            <ArrowLeft /> Back to proofs
          </Button>
          <h2 className="text-lg font-medium">
            History: <span className="text-accent">{historyType.replace(/_/g, " ")}</span>
          </h2>
          {historyLoading && <div className="flex justify-center py-8"><Loader2 className="animate-spin text-muted-foreground" /></div>}
          {history && history.length === 0 && <p className="text-sm text-muted-foreground">No history found.</p>}
          {history && history.map((proof, i) => (
            <Card key={i} className="relative">
              {i < (history.length - 1) && (
                <div className="absolute left-6 top-full w-px h-4 bg-border" />
              )}
              <CardContent className="pt-4 space-y-2">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary">v{proof.version}</Badge>
                  <span className="text-xs text-muted-foreground">{proof.issued_at}</span>
                </div>
                <div className="text-xs font-mono text-muted-foreground break-all">{proof.proof_hash}</div>
                <div className="flex gap-4 text-xs text-muted-foreground">
                  <span>Status: <strong className="text-foreground">{proof.status}</strong></span>
                  {proof.registry_txid && <span>Tx: {proof.registry_txid.slice(0, 12)}…</span>}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Proof list */}
      {!historyType && proofs && (
        <div className="space-y-3">
          {proofs.length === 0 && <p className="text-sm text-muted-foreground">No proofs found for this token.</p>}
          {proofs.map((proof, i) => (
            <Card key={i} className="cursor-pointer hover:border-accent/50 transition-colors" onClick={() => fetchHistory(proof.proof_type)}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium capitalize">
                    {proof.proof_type.replace(/_/g, " ")}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">v{proof.version}</Badge>
                    <History className="h-3.5 w-3.5 text-muted-foreground" />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 pt-0">
                <div className="text-xs font-mono text-muted-foreground break-all">{proof.proof_hash}</div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span>Status: <strong className="text-foreground">{proof.status}</strong></span>
                  <span>Issued: {proof.issued_at}</span>
                  {proof.registry_app_id && <span>App ID: {proof.registry_app_id}</span>}
                  {proof.registry_txid && <span>Tx: {proof.registry_txid.slice(0, 12)}…</span>}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

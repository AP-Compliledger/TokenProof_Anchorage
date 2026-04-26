import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/StatusBadge";
import { JsonViewer } from "@/components/JsonViewer";
import { api, type Decision } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Search } from "lucide-react";

export default function DecisionPage() {
  const { toast } = useToast();
  const [tokenId, setTokenId] = useState("");
  const [loading, setLoading] = useState(false);
  const [decision, setDecision] = useState<Decision | null>(null);

  const fetch = async () => {
    if (!tokenId) return;
    setLoading(true);
    setDecision(null);
    try {
      const d = await api.getDecision(Number(tokenId));
      setDecision(d);
    } catch (e: unknown) {
      toast({ title: "Decision lookup failed", description: (e as Error).message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container max-w-2xl py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Compliance Decision</h1>
        <p className="text-sm text-muted-foreground mt-1">Look up the compliance status for a token.</p>
      </div>

      <div className="flex gap-2">
        <div className="flex-1 space-y-1.5">
          <Label htmlFor="dec-token">Token ID</Label>
          <Input
            id="dec-token"
            placeholder="e.g. 312769"
            value={tokenId}
            onChange={(e) => setTokenId(e.target.value.replace(/\D/g, ""))}
            className="font-mono"
            onKeyDown={(e) => e.key === "Enter" && fetch()}
          />
        </div>
        <div className="flex items-end">
          <Button onClick={fetch} disabled={loading || !tokenId}>
            {loading ? <Loader2 className="animate-spin" /> : <Search />}
            Lookup
          </Button>
        </div>
      </div>

      {decision && (
        <Card>
          <CardContent className="pt-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium">Status:</span>
              <StatusBadge status={decision.status} />
            </div>
            <div className="space-y-2 text-sm">
              <div>
                <span className="font-medium">Expires:</span>{" "}
                <span className="text-muted-foreground">{decision.expires_at}</span>
              </div>
              <div>
                <span className="font-medium">Reason Codes:</span>
                <ul className="list-disc list-inside mt-1 text-muted-foreground">
                  {decision.reason_codes.map((code, i) => (
                    <li key={i}>{code}</li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="font-medium">Policy Packs:</span>
                <ul className="list-disc list-inside mt-1 text-muted-foreground">
                  {decision.policy_packs.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div>
              <span className="text-sm font-medium">Proof Snapshot:</span>
              <div className="mt-1">
                <JsonViewer data={decision.proof_snapshot} />
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { Search, Loader2, ExternalLink, FileCheck2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { generateCertificateId } from "@/components/ProofCertificateCard";
import { useToast } from "@/hooks/use-toast";
import { api, type PassportData } from "@/lib/api";

function computeSnapshotHash(data: unknown): string {
  const str = JSON.stringify(data || []);
  const h = Array.from(new TextEncoder().encode(str))
    .reduce((h, b) => ((h << 5) - h + b) | 0, 0);
  return "0x" + h.toString(16).replace("-", "f").slice(0, 10);
}

interface ExplorerResult extends PassportData {
  anchor_status?: string;
}

export default function ExplorerPage() {
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<ExplorerResult[]>([]);
  const [statusFilter, setStatusFilter] = useState("all");

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const result = await api.verifyExplorer(query.trim());
      let anchorStatus = "unknown";
      try {
        const onchain = await api.getOnChainState(result.token_id);
        anchorStatus = onchain.anchor_status;
      } catch { /* fallback */ }
      const enriched: ExplorerResult = { ...result, anchor_status: anchorStatus };
      setResults((prev) => {
        const exists = prev.find((r) => r.token_id === enriched.token_id);
        return exists ? prev.map((r) => (r.token_id === enriched.token_id ? enriched : r)) : [enriched, ...prev];
      });
    } catch (e: unknown) {
      toast({ title: "Verification failed", description: (e as Error).message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const filtered = statusFilter === "all" ? results : results.filter((r) => r.status === statusFilter);

  return (
    <div className="container px-4 py-6 md:py-8 space-y-6">
      <div>
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-foreground">Token Explorer</h1>
        <p className="text-[9px] md:text-xs font-mono tracking-widest uppercase text-muted-foreground mt-1">
          Search and verify token proof records
        </p>
      </div>

      <div className="flex gap-2 sm:gap-3 max-w-2xl">
        <Input
          placeholder="Token ID or certificate reference"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className="font-mono h-10 bg-card"
        />
        <Button onClick={handleSearch} disabled={!query.trim() || loading} className="h-10 px-4 sm:px-5">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Search className="h-3.5 w-3.5 mr-1.5" /> Verify</>}
        </Button>
      </div>

      <div className="flex gap-3 items-center">
        <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Filter:</span>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-36 h-8 text-xs bg-card">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="certified">Certified</SelectItem>
            <SelectItem value="conditional">Conditional</SelectItem>
            <SelectItem value="revoked">Revoked</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {filtered.length > 0 && (
        <Tabs defaultValue="tokens" className="space-y-4">
          <TabsList>
            <TabsTrigger value="tokens" className="text-xs">Tokens</TabsTrigger>
            <TabsTrigger value="certificates" className="text-xs gap-1">
              <FileCheck2 className="h-3 w-3" /> Certificates
            </TabsTrigger>
          </TabsList>

          <TabsContent value="tokens">
            {/* Desktop table */}
            <div className="hidden md:block rounded-lg border border-border bg-card overflow-x-auto panel-glow">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-medium">Token ID</th>
                    <th className="px-4 py-3 text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-medium">Decision</th>
                    <th className="px-4 py-3 text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-medium">Anchor</th>
                    <th className="px-4 py-3 text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-medium">Snapshot</th>
                    <th className="px-4 py-3 text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-medium">Evaluated</th>
                    <th className="w-10" />
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((r) => (
                    <tr key={r.token_id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3 font-mono text-xs text-foreground">{r.token_id}</td>
                      <td className="px-4 py-3">
                        <span className={cn(
                          "inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[10px] font-mono font-semibold uppercase",
                          r.status === "certified" && "border-certified/30 bg-certified/10 text-certified",
                          r.status === "conditional" && "border-conditional/30 bg-conditional/10 text-conditional",
                          r.status === "revoked" && "border-revoked/30 bg-revoked/10 text-revoked",
                        )}>
                          {r.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={cn(
                          "inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[9px] font-mono font-semibold uppercase",
                          r.anchor_status === "anchored"
                            ? "border-certified/30 bg-certified/10 text-certified"
                            : "border-muted-foreground/30 bg-muted/50 text-muted-foreground",
                        )}>
                          {(r.anchor_status || "unknown").replace(/_/g, " ")}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-[10px] text-muted-foreground">{computeSnapshotHash(r.proofs)}</td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">{r.last_evaluated ? new Date(r.last_evaluated).toLocaleDateString() : "—"}</td>
                      <td className="px-4 py-3">
                        <Link to={`/passport?token=${r.token_id}`}>
                          <ExternalLink className="h-3.5 w-3.5 text-muted-foreground hover:text-primary transition-colors" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="md:hidden space-y-3">
              {filtered.map((r) => (
                <Link key={r.token_id} to={`/passport?token=${r.token_id}`} className="block rounded-lg border border-border bg-card p-4 space-y-2 panel-glow">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold text-foreground">TOKEN-{r.token_id}</span>
                    <span className={cn(
                      "inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[10px] font-mono font-semibold uppercase",
                      r.status === "certified" && "border-certified/30 bg-certified/10 text-certified",
                      r.status === "conditional" && "border-conditional/30 bg-conditional/10 text-conditional",
                      r.status === "revoked" && "border-revoked/30 bg-revoked/10 text-revoked",
                    )}>
                      {r.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-muted-foreground font-mono">
                    <span>Anchor: {(r.anchor_status || "unknown").replace(/_/g, " ")}</span>
                    <span>{r.last_evaluated ? new Date(r.last_evaluated).toLocaleDateString() : "—"}</span>
                  </div>
                </Link>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="certificates">
            {/* Desktop table */}
            <div className="hidden md:block rounded-lg border-2 border-primary/20 bg-card overflow-x-auto panel-glow">
              <div className="px-5 py-3 border-b border-border flex items-center gap-2">
                <FileCheck2 className="h-4 w-4 text-secondary" />
                <h3 className="text-xs font-semibold text-foreground tracking-tight">Proof Certificates</h3>
              </div>
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-medium">Certificate ID</th>
                    <th className="px-4 py-3 text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-medium">Token</th>
                    <th className="px-4 py-3 text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-medium">Decision</th>
                    <th className="px-4 py-3 text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-medium">Anchor</th>
                    <th className="w-10" />
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((r) => (
                    <tr key={r.token_id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3 font-mono text-[10px] text-secondary">{generateCertificateId(String(r.token_id), r.expires_at)}</td>
                      <td className="px-4 py-3 font-mono text-xs text-foreground">{r.token_id}</td>
                      <td className="px-4 py-3">
                        <span className={cn(
                          "inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[10px] font-mono font-semibold uppercase",
                          r.status === "certified" && "border-certified/30 bg-certified/10 text-certified",
                          r.status === "conditional" && "border-conditional/30 bg-conditional/10 text-conditional",
                          r.status === "revoked" && "border-revoked/30 bg-revoked/10 text-revoked",
                        )}>
                          {r.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={cn(
                          "inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[9px] font-mono font-semibold uppercase",
                          r.anchor_status === "anchored"
                            ? "border-certified/30 bg-certified/10 text-certified"
                            : "border-muted-foreground/30 bg-muted/50 text-muted-foreground",
                        )}>
                          {(r.anchor_status || "unknown").replace(/_/g, " ")}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <Link to={`/passport?token=${r.token_id}`}>
                          <ExternalLink className="h-3.5 w-3.5 text-muted-foreground hover:text-primary transition-colors" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="md:hidden space-y-3">
              {filtered.map((r) => (
                <Link key={r.token_id} to={`/passport?token=${r.token_id}`} className="block rounded-lg border-2 border-primary/20 bg-card p-4 space-y-2 panel-glow">
                  <div className="text-[10px] font-mono text-secondary">{generateCertificateId(String(r.token_id), r.expires_at)}</div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold text-foreground">TOKEN-{r.token_id}</span>
                    <span className={cn(
                      "inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[10px] font-mono font-semibold uppercase",
                      r.status === "certified" && "border-certified/30 bg-certified/10 text-certified",
                      r.status === "conditional" && "border-conditional/30 bg-conditional/10 text-conditional",
                      r.status === "revoked" && "border-revoked/30 bg-revoked/10 text-revoked",
                    )}>
                      {r.status}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      )}

      {results.length === 0 && !loading && (
        <div className="text-center py-12 sm:py-16">
          <p className="text-sm text-muted-foreground">Search for a token to view proof records.</p>
        </div>
      )}
    </div>
  );
}

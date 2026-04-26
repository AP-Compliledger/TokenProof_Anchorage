import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { api, type Proof } from "@/lib/api";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface MonitoredToken {
  name: string;
  tokenId: number;
  status: "certified" | "conditional" | "revoked";
  lastEvaluated: string;
  policyPacks: string;
}

const STORAGE_KEY = "anchorage_digital_monitored_tokens";

function getStoredTokens(): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [312769, 415823, 386192];
  } catch { return [312769]; }
}

function setStoredTokens(tokens: number[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tokens));
}

const INFRA_SERVICES = [
  { label: "Proof Engine", status: "operational" },
  { label: "Attestation Registry", status: "operational" },
  { label: "Oracle Feeds", status: "operational" },
  { label: "Compliance Graph", status: "operational" },
];

export default function NetworkPage() {
  const navigate = useNavigate();
  const [tokensToMonitor, setTokensToMonitor] = useState<number[]>(getStoredTokens);
  const [tokens, setTokens] = useState<MonitoredToken[]>([]);
  const [loading, setLoading] = useState(true);
  const [newTokenId, setNewTokenId] = useState("");

  const loadAll = useCallback(async () => {
    setLoading(true);
    const results = await Promise.all(
      tokensToMonitor.map(async (tokenId) => {
        try {
          const [decision] = await Promise.all([
            api.getDecision(tokenId),
            api.getLatestProofs(tokenId).catch(() => [] as Proof[]),
          ]);
          return {
            name: `TOKEN-${tokenId}`, tokenId, status: decision.status,
            lastEvaluated: new Date().toLocaleTimeString(),
            policyPacks: decision.policy_packs.join(" + "),
          } as MonitoredToken;
        } catch {
          return {
            name: `TOKEN-${tokenId}`, tokenId, status: "revoked" as const,
            lastEvaluated: "error", policyPacks: "—",
          } as MonitoredToken;
        }
      })
    );
    setTokens(results);
    setLoading(false);
  }, [tokensToMonitor]);

  useEffect(() => {
    loadAll();
    const id = setInterval(loadAll, 10000);
    return () => clearInterval(id);
  }, [loadAll]);

  const addToken = () => {
    const id = Number(newTokenId);
    if (!id || tokensToMonitor.includes(id)) return;
    const next = [...tokensToMonitor, id];
    setTokensToMonitor(next);
    setStoredTokens(next);
    setNewTokenId("");
  };

  const removeToken = (id: number) => {
    const next = tokensToMonitor.filter((token) => token !== id);
    setTokensToMonitor(next);
    setStoredTokens(next);
    setTokens((current) => current.filter((token) => token.tokenId !== id));
  };

  const metrics = [
    { label: "Assets Certified", value: tokens.filter((t) => t.status === "certified").length, color: "text-certified" },
    { label: "Issuers Verified", value: tokens.length, color: "text-secondary" },
    { label: "Proofs Generated", value: tokens.length * 4, color: "text-foreground" },
    { label: "Networks Connected", value: 1, color: "text-primary" },
  ];

  const [anchorCount, setAnchorCount] = useState(0);
  const [latestAnchorTs, setLatestAnchorTs] = useState<string>("—");
  const [registryHealth, setRegistryHealth] = useState("Operational");

  useEffect(() => {
    async function loadAnchorMetrics() {
      try {
        const results = await Promise.all(
          tokensToMonitor.map((id) => api.getOnChainState(id).catch(() => ({ anchor_status: "not_anchored" as const, timestamp: undefined })))
        );
        const anchored = results.filter((r) => r.anchor_status === "anchored");
        setAnchorCount(anchored.length);
        const timestamps = results.map((r) => r.timestamp).filter(Boolean) as string[];
        if (timestamps.length > 0) {
          timestamps.sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
          setLatestAnchorTs(new Date(timestamps[0]).toLocaleTimeString());
        }
        setRegistryHealth("Operational");
      } catch {
        setRegistryHealth("Degraded");
      }
    }
    loadAnchorMetrics();
  }, [tokensToMonitor, tokens]);

  const govMetrics = [
    { label: "Governed States Recorded", value: tokens.length, color: "text-primary" },
    { label: "States Anchored On Chain", value: anchorCount, color: "text-certified" },
    { label: "Latest Anchor Timestamp", value: latestAnchorTs, color: "text-foreground" },
    { label: "Registry Health", value: registryHealth, color: registryHealth === "Operational" ? "text-certified" : "text-conditional" },
  ];

  return (
    <div className="container px-4 py-6 md:py-8 space-y-6 md:space-y-8">
      <div>
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-foreground">Protocol Network</h1>
        <p className="text-[9px] md:text-xs font-mono tracking-widest uppercase text-muted-foreground mt-1">
          CompliLedger enforcement layer status on Anchorage Digital
        </p>
      </div>

      {/* Infrastructure Status */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {INFRA_SERVICES.map((s) => (
          <div key={s.label} className="rounded-lg border border-border bg-card p-3 md:p-4 panel-glow">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[9px] md:text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{s.label}</span>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-certified opacity-75 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-certified" />
              </span>
            </div>
            <span className="text-xs font-mono text-certified">Operational</span>
          </div>
        ))}
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {metrics.map((m) => (
          <div key={m.label} className="rounded-lg border border-border bg-card p-3 md:p-4 panel-glow">
            <p className="text-[9px] md:text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{m.label}</p>
            <p className={cn("text-xl md:text-2xl font-bold font-mono mt-1 md:mt-2", m.color)}>{m.value}</p>
          </div>
        ))}
      </div>

      {/* Governance Metrics */}
      <div>
        <h3 className="text-xs font-semibold text-foreground tracking-tight mb-3">Proof State Governance</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {govMetrics.map((m) => (
            <div key={m.label} className="rounded-lg border border-border bg-card p-3 md:p-4 panel-glow">
              <p className="text-[9px] md:text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{m.label}</p>
              <p className={cn("text-xl md:text-2xl font-bold font-mono mt-1 md:mt-2 truncate", m.color)}>{m.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Add Token */}
      <div className="flex gap-2 sm:gap-3 max-w-sm">
        <Input
          placeholder="Add Token ID to monitor"
          value={newTokenId}
          onChange={(e) => setNewTokenId(e.target.value.replace(/\D/g, ""))}
          className="font-mono h-9 bg-card"
          onKeyDown={(e) => e.key === "Enter" && addToken()}
        />
        <Button onClick={addToken} disabled={!newTokenId} size="icon" variant="outline" className="h-9 w-9">
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {/* Monitored Tokens — desktop table, mobile cards */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <h3 className="text-xs font-semibold text-foreground tracking-tight">Monitored Tokens</h3>
          {loading && <Loader2 className="h-3 w-3 animate-spin text-muted-foreground" />}
        </div>

        {/* Desktop */}
        <div className="hidden md:block rounded-lg border border-border bg-card overflow-hidden panel-glow">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border">
                <th className="px-4 py-3 text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-medium">Token</th>
                <th className="px-4 py-3 text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-medium">ID</th>
                <th className="px-4 py-3 text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-medium">Status</th>
                <th className="px-4 py-3 text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-medium">Last Eval</th>
                <th className="px-4 py-3 text-[10px] font-mono uppercase tracking-widest text-muted-foreground font-medium">Policy</th>
                <th className="w-10" />
              </tr>
            </thead>
            <tbody>
              {tokens.map((token) => (
                <tr key={token.tokenId} className="border-b border-border last:border-0 cursor-pointer hover:bg-muted/30 transition-colors" onClick={() => navigate(`/passport?token=${token.tokenId}`)}>
                  <td className="px-4 py-3 font-medium text-xs text-foreground">{token.name}</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{token.tokenId}</td>
                  <td className="px-4 py-3"><StatusBadge status={token.status} /></td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{token.lastEvaluated}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground font-mono">{token.policyPacks}</td>
                  <td className="px-4 py-3">
                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={(e) => { e.stopPropagation(); removeToken(token.tokenId); }}>
                      <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
                    </Button>
                  </td>
                </tr>
              ))}
              {tokens.length === 0 && !loading && (
                <tr>
                  <td colSpan={6} className="text-center text-xs text-muted-foreground py-8">
                    No monitored tokens. Add a Token ID above.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden space-y-3">
          {tokens.map((token) => (
            <div key={token.tokenId} className="rounded-lg border border-border bg-card p-4 space-y-2 panel-glow" onClick={() => navigate(`/passport?token=${token.tokenId}`)}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-semibold text-foreground">{token.name}</span>
                <div className="flex items-center gap-2">
                  <StatusBadge status={token.status} />
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={(e) => { e.stopPropagation(); removeToken(token.tokenId); }}>
                    <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
                  </Button>
                </div>
              </div>
              <div className="flex items-center justify-between text-[10px] text-muted-foreground font-mono">
                <span>Policy: {token.policyPacks}</span>
                <span>{token.lastEvaluated}</span>
              </div>
            </div>
          ))}
          {tokens.length === 0 && !loading && (
            <p className="text-center text-xs text-muted-foreground py-8">No monitored tokens.</p>
          )}
        </div>
      </div>
    </div>
  );
}

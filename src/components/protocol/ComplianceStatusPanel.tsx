import { StatusBadge } from "@/components/StatusBadge";
import { Loader2 } from "lucide-react";

interface Props {
  status?: "certified" | "conditional" | "revoked";
  lastEvaluated?: string;
  loading?: boolean;
}

export function ComplianceStatusPanel({ status = "certified", lastEvaluated, loading }: Props) {
  const timeLabel = lastEvaluated
    ? new Date(lastEvaluated).toLocaleString()
    : "3 seconds ago";

  return (
    <div className="rounded-lg border border-border bg-card p-6 space-y-4">
      <h3 className="text-sm font-semibold text-foreground tracking-tight">Compliance Status</h3>
      <div className="flex items-center justify-center py-4">
        {loading ? <Loader2 className="animate-spin h-6 w-6 text-muted-foreground" /> : <StatusBadge status={status} />}
      </div>
      <p className="text-xs text-muted-foreground text-center">
        Last evaluated: <span className="text-foreground">{timeLabel}</span>
      </p>
    </div>
  );
}

import { useEffect, useState } from "react";
import { getConnectionState, onConnectionStateChange } from "@/lib/api";
import { cn } from "@/lib/utils";

export function ConnectionBadge() {
  const [state, setState] = useState(getConnectionState);

  useEffect(() => {
    return onConnectionStateChange(setState);
  }, []);

  const config = {
    connected: { label: "Connected", dotClass: "bg-certified" },
    degraded: { label: "Degraded", dotClass: "bg-conditional" },
    offline: { label: "Offline", dotClass: "bg-revoked" },
  }[state];

  return (
    <div className="flex items-center gap-1.5">
      <span className={cn("h-2 w-2 rounded-full shrink-0", config.dotClass)} />
      <span className="text-[10px] text-muted-foreground hidden sm:inline">{config.label}</span>
    </div>
  );
}

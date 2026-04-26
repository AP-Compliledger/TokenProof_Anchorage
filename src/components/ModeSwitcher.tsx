import { useMode } from "@/contexts/ModeContext";
import { cn } from "@/lib/utils";

export function ModeSwitcher() {
  const { mode, setMode } = useMode();

  return (
    <div className="flex items-center rounded-md border border-border bg-muted/50 p-0.5">
      <button
        onClick={() => setMode("protocol")}
        className={cn(
          "px-3 py-1 text-[11px] font-medium rounded-sm transition-all",
          mode === "protocol"
            ? "bg-primary/15 text-primary shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        Protocol
      </button>
      <button
        onClick={() => setMode("developer")}
        className={cn(
          "px-3 py-1 text-[11px] font-medium rounded-sm transition-all",
          mode === "developer"
            ? "bg-secondary/15 text-secondary shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        Developer
      </button>
    </div>
  );
}

import { cn } from "@/lib/utils";

type Status = "certified" | "conditional" | "revoked";

const statusStyles: Record<Status, string> = {
  certified: "bg-certified/15 text-certified border-certified/30",
  conditional: "bg-conditional/15 text-conditional border-conditional/30",
  revoked: "bg-revoked/15 text-revoked border-revoked/30",
};

const dotStyles: Record<Status, string> = {
  certified: "bg-certified",
  conditional: "bg-conditional",
  revoked: "bg-revoked",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider",
        statusStyles[status]
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", dotStyles[status])} />
      {status}
    </span>
  );
}

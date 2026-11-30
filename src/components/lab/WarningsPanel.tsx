import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import type { Warning } from "@/lib/simulation";
import { cn } from "@/lib/utils";

export function WarningsPanel({ items }: { items: Warning[] }) {
  return (
    <ul className="space-y-2">
      {items.map((w) => {
        const Icon = w.level === "ok" ? CheckCircle2 : w.level === "warning" ? AlertTriangle : XCircle;
        return (
          <li key={w.message} className={cn("flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium",
            w.level === "ok" && "border-success/30 bg-success/10 text-success",
            w.level === "warning" && "border-warning/40 bg-warning/15 text-warning-foreground",
            w.level === "error" && "border-destructive/30 bg-destructive/10 text-destructive")}>
            <Icon className="h-4 w-4 shrink-0" />{w.message}
          </li>
        );
      })}
    </ul>
  );
}

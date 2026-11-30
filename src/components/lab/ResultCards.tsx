import type { Results } from "@/lib/simulation";

const fmt = (v: number | null) => (v === null ? "> 60" : v > 60 ? "> 60" : v.toFixed(1));

export function ResultCards({ r }: { r: Results }) {
  const items = [
    { label: "Hardness", value: r.hardness.toFixed(1), unit: "kP", hint: "Target 4–10" },
    { label: "Disintegration", value: r.disintegration.toFixed(1), unit: "min", hint: "IR limit ≤ 15" },
    { label: "Friability", value: r.friability.toFixed(2), unit: "%", hint: "Limit ≤ 1%" },
    { label: "T50", value: fmt(r.t50), unit: "min", hint: "50% dissolved" },
    { label: "T80", value: fmt(r.t80), unit: "min", hint: "80% dissolved" },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
      {items.map((i) => (
        <div key={i.label} className="rounded-2xl border bg-card p-3 shadow-xs">
          <div className="text-xs font-medium text-muted-foreground">{i.label}</div>
          <div className="mt-1 font-mono text-xl font-semibold text-foreground">{i.value}<span className="ml-1 text-xs font-normal text-muted-foreground">{i.unit}</span></div>
          <div className="text-[11px] text-muted-foreground">{i.hint}</div>
        </div>
      ))}
    </div>
  );
}

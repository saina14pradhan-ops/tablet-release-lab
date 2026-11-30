import type { Formulation, Results } from "@/lib/simulation";

export function TabletVisual({ f, r }: { f: Formulation; r: Results }) {
  const soft = r.hardness < 6;
  const capped = f.force > 20;
  const sr = f.releaseType === "SR";
  const fill = sr ? "var(--tablet-sr)" : f.drug === "ibuprofen" ? "var(--tablet-ibu)" : f.drug === "metformin" ? "var(--tablet-met)" : "var(--tablet-para)";
  const shine = 0.15 + (f.lubricant / 3) * 0.5;
  const status = capped ? "Capping risk" : soft ? "Soft, crumbly" : "Intact tablet";
  return (
    <div className="flex flex-col items-center gap-2">
      <svg viewBox="0 0 200 150" className="h-36 w-48" role="img" aria-label={`Tablet: ${status}`}>
        <ellipse cx="100" cy="112" rx="70" ry="18" fill="var(--tablet-edge)" />
        <rect x="30" y="72" width="140" height="40" fill="var(--tablet-edge)" />
        <g transform={capped ? "translate(6 -14) rotate(-6 100 72)" : undefined}>
          <ellipse cx="100" cy="72" rx="70" ry="22" fill={fill} stroke="var(--tablet-edge)" strokeWidth="2" />
          <ellipse cx="82" cy="66" rx="30" ry="7" fill="white" opacity={shine} />
          <line x1="100" y1="54" x2="100" y2="90" stroke="var(--tablet-edge)" strokeWidth="2" opacity="0.6" />
        </g>
        {soft && (
          <g stroke="var(--destructive)" strokeWidth="2" fill="none" strokeLinecap="round">
            <path d="M48 70 l12 6 l-4 8 l10 6" />
            <path d="M140 62 l-8 10 l10 4 l-6 10" />
            {r.hardness < 4.8 && <path d="M90 100 l8 -10 l8 6 l6 -8" />}
          </g>
        )}
        {capped && <path d="M30 76 Q100 96 170 76" stroke="var(--destructive)" strokeWidth="2" strokeDasharray="4 3" fill="none" />}
      </svg>
      <span className="text-xs font-medium text-muted-foreground">{status} · {sr ? "HPMC matrix" : "IR core"}</span>
    </div>
  );
}

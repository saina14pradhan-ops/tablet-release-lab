import { DRUGS, f2, simulate, type Formulation } from "@/lib/simulation";
import { ReleaseChart } from "./ReleaseChart";

function Summary({ label, f }: { label: string; f: Formulation }) {
  const r = simulate(f);
  return (
    <div className="rounded-2xl border bg-card p-4 text-sm shadow-xs">
      <div className="mb-2 font-semibold text-foreground">Formulation {label}</div>
      <dl className="grid grid-cols-2 gap-x-3 gap-y-1 text-muted-foreground">
        <dt>Drug</dt><dd className="text-foreground">{DRUGS[f.drug].label}</dd>
        <dt>Release</dt><dd className="text-foreground">{f.releaseType === "IR" ? "Immediate" : `Sustained (${f.srModel === "higuchi" ? "Higuchi" : "Peppas"})`}</dd>
        <dt>Disintegrant</dt><dd className="text-foreground">{f.disintegrant}%</dd>
        <dt>Lubricant</dt><dd className="text-foreground">{f.lubricant}%</dd>
        {f.releaseType === "SR" && (<><dt>HPMC</dt><dd className="text-foreground">{f.hpmc}%</dd></>)}
        <dt>Force</dt><dd className="text-foreground">{f.force} kN</dd>
        <dt>Hardness</dt><dd className="text-foreground">{r.hardness.toFixed(1)} kP</dd>
        <dt>T80</dt><dd className="text-foreground">{r.t80 === null || r.t80 > 60 ? "> 60" : r.t80} min</dd>
      </dl>
    </div>
  );
}

export function ComparePanel({ A, B }: { A: Formulation; B: Formulation }) {
  const a = simulate(A).profile;
  const b = simulate(B).profile;
  const val = f2(a, b);
  const similar = val >= 50;
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border bg-card p-4 shadow-sm sm:p-6">
        <ReleaseChart height={340} series={[{ name: "Formulation A", data: a, color: "var(--primary)" }, { name: "Formulation B", data: b, color: "var(--chart-blue)", dashed: true }]} />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <div className={`rounded-2xl border p-5 ${similar ? "border-success/30 bg-success/10" : "border-destructive/30 bg-destructive/10"}`}>
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Similarity factor f2</div>
          <div className={`mt-1 font-mono text-4xl font-bold ${similar ? "text-success" : "text-destructive"}`}>{val.toFixed(1)}</div>
          <p className="mt-2 text-sm text-foreground">{similar ? "f2 ≥ 50: profiles are similar (average difference ≤ ~10%)." : "f2 < 50: profiles are not similar."}</p>
        </div>
        <Summary label="A" f={A} />
        <Summary label="B" f={B} />
      </div>
    </div>
  );
}

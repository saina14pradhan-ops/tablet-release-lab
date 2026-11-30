import { createFileRoute, Link } from "@tanstack/react-router";
import { Dices, FileDown, RotateCcw, Save } from "lucide-react";
import { useMemo, useState } from "react";
import { ControlPanel } from "@/components/lab/ControlPanel";
import { ReleaseChart } from "@/components/lab/ReleaseChart";
import { ResultCards } from "@/components/lab/ResultCards";
import { TabletVisual } from "@/components/lab/TabletVisual";
import { WarningsPanel } from "@/components/lab/WarningsPanel";
import { setLab, useLab } from "@/lib/lab-store";
import { openReport } from "@/lib/report";
import { DEFAULT_FORMULATION, DRUGS, randomFormulation, simulate, warnings, type Formulation } from "@/lib/simulation";

export const Route = createFileRoute("/lab")({
  head: () => ({
    meta: [
      { title: "Lab – FormuLens" },
      { name: "description", content: "Adjust excipients and process settings and watch the dissolution profile update live." },
      { property: "og:title", content: "Lab – FormuLens" },
      { property: "og:description", content: "Adjust excipients and process settings and watch the dissolution profile update live." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Lab,
});

const btn = "inline-flex items-center gap-1.5 rounded-lg border bg-card px-3 py-2 text-sm font-medium text-foreground hover:bg-accent";

function Lab() {
  const { current: f, A, B } = useLab();
  const [saved, setSaved] = useState<string | null>(null);
  const update = (p: Partial<Formulation>) => setLab({ current: { ...f, ...p } });
  const r = useMemo(() => simulate(f), [f]);
  const w = useMemo(() => warnings(f, r), [f, r]);
  const save = (slot: "A" | "B") => { setLab({ [slot]: f }); setSaved(slot); };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 grid grid-cols-1 gap-3 sm:flex sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">Formulation Lab</h1>
          <p className="text-sm text-muted-foreground">{DRUGS[f.drug].label} · {f.releaseType === "IR" ? "Immediate release" : "Sustained release"}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className={btn} onClick={() => setLab({ current: DEFAULT_FORMULATION })}><RotateCcw className="h-4 w-4" />Reset</button>
          <button className={btn} onClick={() => setLab({ current: randomFormulation(f) })}><Dices className="h-4 w-4" />Randomize</button>
          <button className={btn} onClick={() => save("A")}><Save className="h-4 w-4" />Save as A</button>
          <button className={btn} onClick={() => save("B")}><Save className="h-4 w-4" />Save as B</button>
          <button className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90" onClick={() => openReport(f)}><FileDown className="h-4 w-4" />Download report</button>
        </div>
      </div>
      {saved && (
        <div className="mb-4 rounded-xl border border-primary/30 bg-accent px-4 py-2 text-sm text-accent-foreground">
          Saved as Formulation {saved}. {A && B ? <Link to="/compare" className="font-semibold underline">Compare A vs B →</Link> : `Save the other slot to compare.`}
        </div>
      )}
      <div className="grid gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">
        <section className="rounded-3xl border bg-card p-5 shadow-sm lg:sticky lg:top-20 lg:self-start">
          <h2 className="mb-5 text-lg font-bold text-foreground">Formulation Controls</h2>
          <ControlPanel f={f} onChange={update} />
        </section>
        <section className="min-w-0 space-y-5">
          <div className="rounded-3xl border bg-card p-4 shadow-sm sm:p-5">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-lg font-bold text-foreground">Live Results</h2>
              <span className="text-xs text-muted-foreground">Dissolution, 0–60 min</span>
            </div>
            <ReleaseChart series={[{ name: "Release", data: r.profile, color: "var(--primary)" }]} />
          </div>
          <ResultCards r={r} />
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl border bg-card p-5 shadow-sm">
              <h3 className="mb-2 text-sm font-semibold text-foreground">Tablet</h3>
              <TabletVisual f={f} r={r} />
            </div>
            <div className="rounded-3xl border bg-card p-5 shadow-sm">
              <h3 className="mb-3 text-sm font-semibold text-foreground">Quality checks</h3>
              <WarningsPanel items={w} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { ComparePanel } from "@/components/lab/ComparePanel";
import { setLab, useLab } from "@/lib/lab-store";

export const Route = createFileRoute("/compare")({
  head: () => ({
    meta: [
      { title: "Compare – FormuLens" },
      { name: "description", content: "Overlay two dissolution profiles and calculate the f2 similarity factor." },
      { property: "og:title", content: "Compare – FormuLens" },
      { property: "og:description", content: "Overlay two dissolution profiles and calculate the f2 similarity factor." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Compare,
});

function Compare() {
  const { A, B, current } = useLab();
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-2xl font-bold text-foreground sm:text-3xl">Compare Formulations</h1>
      <p className="mb-6 text-sm text-muted-foreground">Formulation A is the reference, B the test. f2 = 50·log₁₀(100 / √(1 + Σ(Rt − Tt)² / n)).</p>
      <div className="mb-6 flex flex-wrap gap-2">
        <button className="rounded-lg border bg-card px-3 py-2 text-sm font-medium hover:bg-accent" onClick={() => setLab({ A: current })}>Set A = current lab tablet</button>
        <button className="rounded-lg border bg-card px-3 py-2 text-sm font-medium hover:bg-accent" onClick={() => setLab({ B: current })}>Set B = current lab tablet</button>
      </div>
      {A && B ? <ComparePanel A={A} B={B} /> : (
        <div className="rounded-3xl border border-dashed bg-card p-10 text-center">
          <p className="font-semibold text-foreground">Save two formulations to compare.</p>
          <p className="mt-1 text-sm text-muted-foreground">A: {A ? "saved ✓" : "empty"} · B: {B ? "saved ✓" : "empty"}</p>
          <Link to="/lab" className="mt-4 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Go to Lab</Link>
        </div>
      )}
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/learn")({
  head: () => ({
    meta: [
      { title: "Learn – FormuLens" },
      { name: "description", content: "Short guides to tablet excipients and drug release models." },
      { property: "og:title", content: "Learn – FormuLens" },
      { property: "og:description", content: "Short guides to tablet excipients and drug release models." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Learn,
});

const excipients = [
  { name: "Filler / Diluent", ex: "MCC, Lactose", text: "Adds bulk so a small dose becomes a tablet of practical size. MCC also improves compressibility; lactose dissolves and aids wetting." },
  { name: "Binder", ex: "PVP (povidone)", text: "Glues particles together during granulation and compression. More binder gives harder, less friable tablets but can slow disintegration." },
  { name: "Disintegrant", ex: "Croscarmellose sodium", text: "Swells and wicks water into the tablet, breaking it apart. Superdisintegrants work at 2–5% and are key for immediate release." },
  { name: "Lubricant", ex: "Magnesium stearate", text: "Reduces friction with the die wall for ejection. It is hydrophobic: above ~1–1.5% it coats particles and slows wetting and dissolution." },
  { name: "Release-controlling polymer", ex: "HPMC", text: "Hydrates to form a gel layer around the tablet. Drug diffuses out slowly through the gel, giving sustained release; more HPMC means slower release." },
  { name: "Process: compression & particle size", ex: "kN, µm", text: "Higher force raises hardness but lowers porosity (slower water uptake) and above ~20 kN risks capping. Smaller particles have more surface area and dissolve faster." },
];

const models = [
  { name: "First-order (Immediate release)", eq: "F(t) = 100 · (1 − e^(−k·t))", text: "Rate is proportional to the drug remaining. Typical of fast-disintegrating IR tablets; k depends on disintegrant, force, lubricant and particle size." },
  { name: "Higuchi (matrix diffusion)", eq: "F(t) = kH · √t", text: "Release from an insoluble or swelling matrix controlled by diffusion. In FormuLens kH = 12 − 0.2·HPMC." },
  { name: "Korsmeyer-Peppas (power law)", eq: "F(t) = 100 · k · tⁿ", text: "n reveals the mechanism: ≈0.45 Fickian diffusion, 0.45–0.89 anomalous (diffusion + swelling/erosion), 0.89 case-II. n rises with HPMC." },
  { name: "f2 similarity factor", eq: "f2 = 50·log₁₀(100/√(1 + Σ(Rt−Tt)²/n))", text: "Regulatory test comparing two dissolution profiles. f2 ≥ 50 (50–100) means similar, i.e. an average difference of about 10% or less." },
];

function Learn() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold text-foreground">Learn</h1>
      <p className="mt-1 text-muted-foreground">The ingredients and equations behind your virtual tablet.</p>
      <h2 className="mt-8 mb-4 text-xs font-semibold uppercase tracking-wider text-primary">Excipients & process</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {excipients.map((e) => (
          <article key={e.name} className="rounded-3xl border bg-card p-5 shadow-xs">
            <h3 className="font-bold text-foreground">{e.name}</h3>
            <p className="text-xs font-medium text-accent-foreground">{e.ex}</p>
            <p className="mt-2 text-sm text-muted-foreground">{e.text}</p>
          </article>
        ))}
      </div>
      <h2 className="mt-10 mb-4 text-xs font-semibold uppercase tracking-wider text-primary">Release models</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {models.map((m) => (
          <article key={m.name} className="rounded-3xl border bg-card p-5 shadow-xs">
            <h3 className="font-bold text-foreground">{m.name}</h3>
            <code className="mt-2 block rounded-lg bg-muted px-3 py-2 font-mono text-sm text-secondary-foreground">{m.eq}</code>
            <p className="mt-2 text-sm text-muted-foreground">{m.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

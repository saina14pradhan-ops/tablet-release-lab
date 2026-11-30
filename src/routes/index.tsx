import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, ArrowRight, GitCompare, SlidersHorizontal } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FormuLens – The Virtual Medicine Manufacturing Laboratory" },
      { name: "description", content: "Design a tablet, tune excipients and process, and watch drug release change live." },
      { property: "og:title", content: "FormuLens – Virtual Medicine Manufacturing Lab" },
      { property: "og:description", content: "Design a tablet, tune excipients and process, and watch drug release change live." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const features = [
  { icon: SlidersHorizontal, title: "Design your tablet", text: "Choose the API, release type, excipient levels, compression force and particle size." },
  { icon: Activity, title: "See release live", text: "First-order, Higuchi and Korsmeyer-Peppas models redraw the dissolution curve instantly." },
  { icon: GitCompare, title: "Compare with f2", text: "Save two formulations, overlay their profiles and test similarity like a regulator." },
];

function Index() {
  return (
    <div style={{ backgroundImage: "var(--gradient-hero)" }}>
      <section className="mx-auto max-w-5xl px-4 pb-16 pt-20 text-center sm:pt-28">
        <span className="inline-block rounded-full border border-primary/30 bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">Virtual pharmaceutics lab</span>
        <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">Formu<span className="text-primary">Lens</span></h1>
        <p className="mt-3 text-lg font-semibold text-secondary-foreground sm:text-2xl">The Virtual Medicine Manufacturing Laboratory</p>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">Formulate a tablet on screen and see, in real time, how every excipient and process choice shapes hardness, disintegration and drug release.</p>
        <Link to="/lab" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:bg-primary/90">Start Experiment <ArrowRight className="h-4 w-4" /></Link>
      </section>
      <section className="mx-auto grid max-w-6xl gap-5 px-4 pb-24 md:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="rounded-3xl border bg-card p-6 shadow-sm">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent text-accent-foreground"><f.icon className="h-5 w-5" /></span>
            <h2 className="mt-4 text-lg font-bold text-foreground">{f.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

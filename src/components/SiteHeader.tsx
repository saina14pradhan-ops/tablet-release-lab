import { Link } from "@tanstack/react-router";
import { FlaskConical } from "lucide-react";

const links = [
  { to: "/lab", label: "Lab" },
  { to: "/compare", label: "Compare" },
  { to: "/learn", label: "Learn" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="flex min-w-0 items-center gap-2 font-bold text-foreground">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground"><FlaskConical className="h-5 w-5" /></span>
          <span className="truncate text-lg">Formu<span className="text-primary">Lens</span></span>
        </Link>
        <nav className="flex gap-1">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground" activeProps={{ className: "bg-accent text-accent-foreground" }}>{l.label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t py-6 text-center text-xs text-muted-foreground">
      <strong className="text-foreground">Educational simulation, not for real drug manufacturing.</strong> · FormuLens Virtual Lab
    </footer>
  );
}

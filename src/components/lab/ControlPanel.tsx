import { Slider } from "@/components/ui/slider";
import { DRUGS, RANGES, type DrugId, type Formulation } from "@/lib/simulation";
import { cn } from "@/lib/utils";

type NumKey = keyof typeof RANGES;

function Row({ label, k, unit, f, onChange }: { label: string; k: NumKey; unit: string; f: Formulation; onChange: (p: Partial<Formulation>) => void }) {
  const [min, max, step] = RANGES[k];
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2 text-sm">
        <label className="min-w-0 font-medium text-foreground">{label}</label>
        <span className="shrink-0 rounded-md bg-accent px-2 py-0.5 font-mono text-xs text-accent-foreground">{f[k]} {unit}</span>
      </div>
      <Slider aria-label={label} min={min} max={max} step={step} value={[f[k]]} onValueChange={(v) => onChange({ [k]: v[0] ?? min })} />
    </div>
  );
}

export function ControlPanel({ f, onChange }: { f: Formulation; onChange: (p: Partial<Formulation>) => void }) {
  const seg = (active: boolean) => cn("flex-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors", active ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground");
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label htmlFor="drug" className="text-sm font-medium">Drug (API)</label>
        <select id="drug" value={f.drug} onChange={(e) => onChange({ drug: e.target.value as DrugId })} className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm">
          {(Object.keys(DRUGS) as DrugId[]).map((d) => <option key={d} value={d}>{DRUGS[d].label}</option>)}
        </select>
        <p className="text-xs text-muted-foreground">{DRUGS[f.drug].note}</p>
      </div>
      <div className="space-y-2">
        <span className="text-sm font-medium">Release type</span>
        <div className="flex gap-1 rounded-xl bg-muted p-1">
          <button type="button" className={seg(f.releaseType === "IR")} onClick={() => onChange({ releaseType: "IR" })}>Immediate Release</button>
          <button type="button" className={seg(f.releaseType === "SR")} onClick={() => onChange({ releaseType: "SR" })}>Sustained Release (HPMC)</button>
        </div>
        {f.releaseType === "SR" && (
          <div className="flex gap-1 rounded-xl bg-muted p-1">
            <button type="button" className={seg(f.srModel === "higuchi")} onClick={() => onChange({ srModel: "higuchi" })}>Higuchi</button>
            <button type="button" className={seg(f.srModel === "peppas")} onClick={() => onChange({ srModel: "peppas" })}>Korsmeyer-Peppas</button>
          </div>
        )}
      </div>
      <fieldset className="space-y-4">
        <legend className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">Excipients (% w/w)</legend>
        <Row label="Filler (MCC/Lactose)" k="filler" unit="%" f={f} onChange={onChange} />
        <Row label="Binder (PVP)" k="binder" unit="%" f={f} onChange={onChange} />
        <Row label="Disintegrant (Croscarmellose)" k="disintegrant" unit="%" f={f} onChange={onChange} />
        <Row label="Lubricant (Mg stearate)" k="lubricant" unit="%" f={f} onChange={onChange} />
        {f.releaseType === "SR" && <Row label="HPMC (release polymer)" k="hpmc" unit="%" f={f} onChange={onChange} />}
      </fieldset>
      <fieldset className="space-y-4">
        <legend className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">Process</legend>
        <Row label="Compression force" k="force" unit="kN" f={f} onChange={onChange} />
        <Row label="Particle size" k="particleSize" unit="µm" f={f} onChange={onChange} />
      </fieldset>
    </div>
  );
}

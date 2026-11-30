export type DrugId = "paracetamol" | "ibuprofen" | "metformin";
export type ReleaseType = "IR" | "SR";
export type SRModel = "higuchi" | "peppas";

export interface Formulation {
  drug: DrugId;
  releaseType: ReleaseType;
  srModel: SRModel;
  filler: number;
  binder: number;
  disintegrant: number;
  lubricant: number;
  hpmc: number;
  force: number;
  particleSize: number;
}

export const DRUGS: Record<DrugId, { label: string; solubility: number; note: string }> = {
  paracetamol: { label: "Paracetamol 500 mg", solubility: 1, note: "Moderately soluble (BCS III/IV borderline)" },
  ibuprofen: { label: "Ibuprofen 400 mg", solubility: 0.7, note: "Poorly water-soluble (BCS II)" },
  metformin: { label: "Metformin 500 mg", solubility: 1.3, note: "Freely soluble (BCS III)" },
};

export const RANGES = {
  filler: [20, 70, 1],
  binder: [1, 10, 0.5],
  disintegrant: [0, 10, 0.5],
  lubricant: [0.25, 3, 0.25],
  hpmc: [0, 40, 1],
  force: [5, 25, 0.5],
  particleSize: [20, 200, 5],
} as const;

export const DEFAULT_FORMULATION: Formulation = {
  drug: "paracetamol",
  releaseType: "IR",
  srModel: "higuchi",
  filler: 55,
  binder: 4,
  disintegrant: 3,
  lubricant: 0.5,
  hpmc: 20,
  force: 12,
  particleSize: 100,
};

export const TIMES = Array.from({ length: 61 }, (_, i) => i);

const pos = (x: number) => Math.max(0.05, x);

export function rateConstant(f: Formulation): number {
  return (
    0.15 *
    (1 + 0.25 * f.disintegrant) *
    pos(1 - 0.04 * (f.force - 5)) *
    pos(1 - 0.15 * (f.lubricant - 0.5)) *
    Math.pow(100 / f.particleSize, 0.3) *
    DRUGS[f.drug].solubility
  );
}

export function higuchiK(f: Formulation): number {
  return Math.max(0.5, 12 - 0.2 * f.hpmc) * DRUGS[f.drug].solubility * pos(1 - 0.15 * (f.lubricant - 0.5));
}

export function peppasN(f: Formulation): number {
  return Math.min(0.89, 0.45 + 0.011 * f.hpmc);
}

export function releaseAt(f: Formulation, t: number): number {
  if (t <= 0) return 0;
  if (f.releaseType === "IR") return 100 * (1 - Math.exp(-rateConstant(f) * t));
  const kH = higuchiK(f);
  if (f.srModel === "higuchi") return Math.min(100, kH * Math.sqrt(t));
  const n = peppasN(f);
  return Math.min(100, 100 * (kH / 100) * Math.pow(t, n));
}

export function releaseProfile(f: Formulation): number[] {
  return TIMES.map((t) => releaseAt(f, t));
}

export function timeToRelease(f: Formulation, pct: number): number | null {
  for (let t = 0; t <= 600; t += 0.1) if (releaseAt(f, t) >= pct) return Math.round(t * 10) / 10;
  return null;
}

export function hardness(f: Formulation): number {
  return 2 + 0.45 * f.force + 0.8 * f.binder - 0.05 * f.disintegrant;
}

export function disintegrationTime(f: Formulation): number {
  return Math.max(0.2, 1 + 0.25 * hardness(f) - 0.3 * f.disintegrant + 0.5 * f.lubricant);
}

/** Educational approximation: friability falls as hardness rises. */
export function friability(f: Formulation): number {
  return Math.max(0.05, 2.5 * Math.exp(-0.3 * (hardness(f) - 2)));
}

export interface Results {
  profile: number[];
  hardness: number;
  disintegration: number;
  friability: number;
  t50: number | null;
  t80: number | null;
}

export function simulate(f: Formulation): Results {
  return {
    profile: releaseProfile(f),
    hardness: hardness(f),
    disintegration: disintegrationTime(f),
    friability: friability(f),
    t50: timeToRelease(f, 50),
    t80: timeToRelease(f, 80),
  };
}

export type WarningLevel = "error" | "warning" | "ok";
export interface Warning { level: WarningLevel; message: string }

export function warnings(f: Formulation, r: Results = simulate(f)): Warning[] {
  const w: Warning[] = [];
  if (f.lubricant > 1.5) w.push({ level: "warning", message: "Over-lubrication slows dissolution" });
  if (f.releaseType === "IR" && f.disintegrant < 1) w.push({ level: "error", message: "Tablet may not disintegrate" });
  if (r.hardness < 4) w.push({ level: "error", message: "Tablet too soft, risk of breaking" });
  if (f.force > 20) w.push({ level: "warning", message: "Risk of capping/lamination" });
  if (f.releaseType === "IR" && r.disintegration > 15) w.push({ level: "error", message: "Fails IP/USP limit" });
  if (r.friability > 1) w.push({ level: "warning", message: "Friability above 1% limit" });
  if (w.length === 0) w.push({ level: "ok", message: "Good formulation" });
  return w;
}

/** f2 similarity factor over paired points (t > 0). */
export function f2(reference: number[], test: number[]): number {
  const n = Math.min(reference.length, test.length);
  let sum = 0;
  let count = 0;
  for (let i = 1; i < n; i++) {
    const d = (reference[i] ?? 0) - (test[i] ?? 0);
    sum += d * d;
    count++;
  }
  if (count === 0) return 100;
  return 50 * Math.log10(100 / Math.sqrt(1 + sum / count));
}

export function randomFormulation(base: Formulation): Formulation {
  const pick = (k: keyof typeof RANGES) => {
    const [min, max, step] = RANGES[k];
    return Math.round((min + Math.random() * (max - min)) / step) * step;
  };
  return {
    ...base,
    filler: pick("filler"),
    binder: pick("binder"),
    disintegrant: pick("disintegrant"),
    lubricant: pick("lubricant"),
    hpmc: pick("hpmc"),
    force: pick("force"),
    particleSize: pick("particleSize"),
  };
}

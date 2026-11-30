import { DRUGS, simulate, warnings, type Formulation } from "./simulation";

export function openReport(f: Formulation) {
  const r = simulate(f);
  const w = warnings(f, r);
  const t = (v: number | null) => (v === null || v > 60 ? "> 60" : v.toFixed(1));
  const rows: [string, string][] = [
    ["Drug", DRUGS[f.drug].label],
    ["Release type", f.releaseType === "IR" ? "Immediate release (first-order)" : `Sustained release (${f.srModel === "higuchi" ? "Higuchi" : "Korsmeyer-Peppas"})`],
    ["Filler (MCC/Lactose)", `${f.filler} %`], ["Binder (PVP)", `${f.binder} %`],
    ["Disintegrant (Croscarmellose)", `${f.disintegrant} %`], ["Lubricant (Mg stearate)", `${f.lubricant} %`],
    ...(f.releaseType === "SR" ? [["HPMC", `${f.hpmc} %`] as [string, string]] : []),
    ["Compression force", `${f.force} kN`], ["Particle size", `${f.particleSize} µm`],
  ];
  const res: [string, string][] = [
    ["Hardness", `${r.hardness.toFixed(1)} kP`], ["Disintegration time", `${r.disintegration.toFixed(1)} min`],
    ["Friability", `${r.friability.toFixed(2)} %`], ["T50", `${t(r.t50)} min`], ["T80", `${t(r.t80)} min`],
  ];
  const profile = [5, 10, 15, 20, 30, 45, 60].map((m) => `<td>${(r.profile[m] ?? 0).toFixed(1)}</td>`).join("");
  const table = (x: [string, string][]) => `<table>${x.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join("")}</table>`;
  const html = `<!doctype html><html><head><title>FormuLens report</title><style>
body{font-family:system-ui,sans-serif;color:#123;max-width:760px;margin:32px auto;padding:0 16px}
h1{color:#0e8a8a;margin-bottom:0}h2{border-bottom:2px solid #cdeaea;padding-bottom:4px;margin-top:28px}
table{border-collapse:collapse;width:100%}th,td{text-align:left;padding:6px 8px;border-bottom:1px solid #e3eef0}
.ok{color:#18794e}.warning{color:#a15c00}.error{color:#c22}small{color:#567}</style></head><body>
<h1>FormuLens Lab Report</h1><small>Generated ${new Date().toLocaleString()}</small>
<h2>Formulation</h2>${table(rows)}<h2>Results</h2>${table(res)}
<h2>Dissolution profile (% dissolved)</h2><table><tr><th>min</th><td>5</td><td>10</td><td>15</td><td>20</td><td>30</td><td>45</td><td>60</td></tr><tr><th>%</th>${profile}</tr></table>
<h2>Warnings</h2><ul>${w.map((x) => `<li class="${x.level}">${x.message}</li>`).join("")}</ul>
<p><small><b>Educational simulation, not for real drug manufacturing.</b></small></p>
<script>window.onload=()=>window.print()</script></body></html>`;
  const win = window.open("", "_blank");
  if (!win) return;
  win.document.write(html);
  win.document.close();
}

import { CartesianGrid, Legend, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { TIMES } from "@/lib/simulation";

export interface Series { name: string; data: number[]; color: string; dashed?: boolean }

export function ReleaseChart({ series, height = 300 }: { series: Series[]; height?: number }) {
  const rows = TIMES.map((t, i) => {
    const r: Record<string, number> = { t };
    series.forEach((s) => { r[s.name] = Math.round((s.data[i] ?? 0) * 10) / 10; });
    return r;
  });
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={rows} margin={{ top: 10, right: 16, left: 0, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="t" type="number" domain={[0, 60]} ticks={[0, 10, 20, 30, 40, 50, 60]} tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} label={{ value: "Time (min)", position: "insideBottom", offset: -4, fontSize: 12, fill: "var(--muted-foreground)" }} />
          <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} label={{ value: "% dissolved", angle: -90, position: "insideLeft", offset: 14, fontSize: 12, fill: "var(--muted-foreground)" }} />
          <Tooltip formatter={(v: number) => `${v}%`} labelFormatter={(t) => `${t} min`} contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", background: "var(--card)" }} />
          <ReferenceLine y={80} stroke="var(--muted-foreground)" strokeDasharray="4 4" label={{ value: "Q = 80%", fontSize: 10, fill: "var(--muted-foreground)", position: "right" }} />
          {series.length > 1 && <Legend verticalAlign="top" height={28} />}
          {series.map((s) => <Line key={s.name} type="monotone" dataKey={s.name} stroke={s.color} strokeWidth={3} strokeDasharray={s.dashed ? "6 4" : undefined} dot={false} isAnimationActive={false} />)}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

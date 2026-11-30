# Tablet Release Lab

Build a web app called "FormuLens - The Virtual Medicine Manufacturing Laboratory" for pharmacy students. It is an interactive virtual lab where users design a tablet and see how the formulation affects drug release. Use React + TypeScript + Tailwind + Recharts. Run all simulation logic client-side in TypeScript (no backend needed). Modern, clean, medical-lab look: white/teal/blue palette, rounded cards, mobile responsive.

PAGES

1. Landing: title, tagline, 3 feature cards, "Start Experiment" button.

2. Lab (main page), two-column layout (stacked on mobile):

   LEFT, "Formulation Controls":

   - Drug dropdown: Paracetamol 500 mg (default), Ibuprofen 400 mg, Metformin 500 mg

   - Release type toggle: Immediate Release / Sustained Release (HPMC)

   - Sliders (% w/w): Filler (MCC/Lactose) 20-70, Binder (PVP) 1-10, Disintegrant (Croscarmellose) 0-10, Lubricant (Mg stearate) 0.25-3, HPMC 0-40 (only in Sustained mode)

   - Process sliders: Compression force 5-25 kN, Particle size 20-200 microns

   RIGHT, "Live Results":

   - Recharts line chart of drug release (% dissolved vs time, 0-60 min), updating live

   - Cards: Hardness (kP), Disintegration time (min), Friability (%), T50, T80

   - SVG tablet visual: color and cracks change with settings (cracked if hardness too low, "capped" look if force too high)

   - Warnings panel (red/yellow/green badges)

3. Compare: save Formulation A and B, overlay both curves, show the f2 similarity factor with interpretation (f2 >= 50 means similar).

4. Learn: short explanations of each excipient and each release model.

SIMULATION LOGIC (put in /lib/simulation.ts)

- Immediate release, first-order: F(t) = 100 * (1 - exp(-k*t))

- Sustained release, Higuchi: F(t) = min(100, kH * sqrt(t))

- Optionally Korsmeyer-Peppas: F(t) = 100 * k * t^n, n between 0.45 and 0.89

- k = 0.15 * (1 + 0.25*disintegrant) * (1 - 0.04*(force-5)) * (1 - 0.15*(lubricant-0.5)) * (100/particleSize)^0.3

- HPMC reduces release: kH = 12 - 0.2*HPMC, and n rises with HPMC

- hardness = 2 + 0.45*force + 0.8*binder - 0.05*disintegrant

- disintegration time = 1 + 0.25*hardness - 0.3*disintegrant + 0.5*lubricant

- f2 = 50 * log10(100 / sqrt(1 + (1/n) * sum((Rt - Tt)^2)))

WARNING RULES

- Lubricant > 1.5%: "Over-lubrication slows dissolution"

- Disintegrant < 1% in IR mode: "Tablet may not disintegrate"

- Hardness < 4 kP: "Tablet too soft, risk of breaking"

- Compression force > 20 kN: "Risk of capping/lamination"

- Disintegration time > 15 min in IR mode: "Fails IP/USP limit"

- All values within range: green "Good formulation"

EXTRA FEATURES

- "Reset" and "Randomize" buttons

- "Download report" button (PDF or printable summary of the formulation, results, and warnings)

- Disclaimer: "Educational simulation, not for real drug manufacturing."

Use sensible default values so the chart shows a realistic curve on first load. Keep the code modular with components: ControlPanel, ReleaseChart, ResultCards, TabletVisual, WarningsPanel, ComparePanel.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/70e1c6ec-cea0-51e8-8df9-6de73a0a7446).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

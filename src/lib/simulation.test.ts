import { describe, expect, it } from "vitest";
import { DEFAULT_FORMULATION as D, f2, hardness, disintegrationTime, rateConstant, releaseAt, warnings, simulate } from "./simulation";

describe("simulation", () => {
  it("hardness formula", () => expect(hardness(D)).toBeCloseTo(2 + 0.45 * 12 + 0.8 * 4 - 0.05 * 3));
  it("disintegration formula", () => expect(disintegrationTime(D)).toBeCloseTo(1 + 0.25 * hardness(D) - 0.9 + 0.25));
  it("IR first-order", () => expect(releaseAt(D, 10)).toBeCloseTo(100 * (1 - Math.exp(-rateConstant(D) * 10))));
  it("Higuchi caps at 100", () => {
    const f = { ...D, releaseType: "SR" as const, hpmc: 0, drug: "paracetamol" as const };
    expect(releaseAt(f, 4)).toBeCloseTo(12 * 2);
    expect(releaseAt(f, 600)).toBe(100);
  });
  it("f2 identical = 100, divergent < 50", () => {
    const a = simulate(D).profile;
    expect(f2(a, a)).toBeCloseTo(100);
    expect(f2(a, simulate({ ...D, releaseType: "SR" }).profile)).toBeLessThan(50);
  });
  it("warning rules", () => {
    expect(warnings(D).map((w) => w.message)).toEqual(["Good formulation"]);
    const m = warnings({ ...D, lubricant: 2, disintegrant: 0.5, force: 22 }).map((w) => w.message);
    expect(m).toContain("Over-lubrication slows dissolution");
    expect(m).toContain("Tablet may not disintegrate");
    expect(m).toContain("Risk of capping/lamination");
    expect(warnings({ ...D, force: 2, binder: 1 }).map((w) => w.message)).toContain("Tablet too soft, risk of breaking");
  });
});

import { describe, it, expect } from "vitest";
import { irr, moic, npv, cumulative } from "@/lib/finance";

describe("npv", () => {
  it("computes present value of a single future cash flow", () => {
    // 1,000 received at year 1, discounted at 10%, should equal 1000/1.1.
    const result = npv(0.1, [{ period: 1, amount: 1000 }]);
    expect(result).toBeCloseTo(1000 / 1.1, 6);
  });
});

describe("irr", () => {
  it("matches the closed-form IRR for a single call and single distribution", () => {
    // -100 now, +121 in 2 years => (121/100)^(1/2) - 1 = 0.10 exactly.
    const result = irr([
      { period: 0, amount: -100 },
      { period: 2, amount: 121 },
    ]);
    expect(result).toBeCloseTo(0.1, 5);
  });

  it("matches the closed-form IRR for a 1-year round trip", () => {
    // -1,000,000 now, +1,250,000 in 1 year => IRR = 25%.
    const result = irr([
      { period: 0, amount: -1_000_000 },
      { period: 1, amount: 1_250_000 },
    ]);
    expect(result).toBeCloseTo(0.25, 5);
  });

  it("returns a negative IRR when capital is partially lost", () => {
    const result = irr([
      { period: 0, amount: -100 },
      { period: 1, amount: 80 },
    ]);
    expect(result).toBeLessThan(0);
    expect(result).toBeCloseTo(-0.2, 5);
  });

  it("throws when the cash flow series has no sign change", () => {
    expect(() => irr([{ period: 0, amount: -100 }, { period: 1, amount: -50 }])).toThrow();
  });
});

describe("moic", () => {
  it("computes total distributions over total calls", () => {
    const result = moic([
      { period: 0, amount: -1_000_000 },
      { period: 1, amount: -500_000 },
      { period: 3, amount: 400_000 },
      { period: 5, amount: 2_400_000 },
    ]);
    // Called: 1,500,000. Distributed: 2,800,000. MOIC = 2,800,000 / 1,500,000.
    expect(result).toBeCloseTo(2_800_000 / 1_500_000, 6);
  });

  it("returns 0 when no capital was called", () => {
    expect(moic([{ period: 0, amount: 100 }])).toBe(0);
  });
});

describe("cumulative", () => {
  it("returns a running total ordered by period", () => {
    const result = cumulative([
      { period: 1, amount: 50 },
      { period: 0, amount: -100 },
    ]);
    expect(result).toEqual([
      { period: 0, cumulative: -100 },
      { period: 1, cumulative: -50 },
    ]);
  });
});

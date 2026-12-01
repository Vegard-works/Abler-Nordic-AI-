/**
 * Deterministic financial calculations. Pure functions, no AI involved —
 * every number here must be independently auditable and unit-tested
 * against hand-computed reference cases (see tests/finance.test.ts).
 */

export type CashFlow = {
  /** Period index, in years (can be fractional), period 0 = initial investment. */
  period: number;
  amount: number;
};

/** Net present value of a signed cash-flow series at a given discount rate. */
export function npv(rate: number, flows: CashFlow[]): number {
  return flows.reduce((sum, f) => sum + f.amount / Math.pow(1 + rate, f.period), 0);
}

/**
 * Internal rate of return via bisection on the NPV function. Bisection
 * (rather than a canned library) keeps the math auditable: IRR is the
 * rate where NPV crosses zero, found by repeatedly halving the search
 * interval. Throws if no sign change is found in the bracket, which means
 * the cash flow series has no real IRR in the search range (e.g. all
 * flows are the same sign).
 */
export function irr(flows: CashFlow[], opts: { low?: number; high?: number; tolerance?: number; maxIterations?: number } = {}): number {
  const low0 = opts.low ?? -0.9999;
  const high0 = opts.high ?? 10;
  const tolerance = opts.tolerance ?? 1e-7;
  const maxIterations = opts.maxIterations ?? 200;

  let low = low0;
  let high = high0;
  const npvLow = npv(low, flows);
  const npvHigh = npv(high, flows);

  if (npvLow === 0) return low;
  if (npvHigh === 0) return high;
  if (Math.sign(npvLow) === Math.sign(npvHigh)) {
    throw new Error(
      "IRR has no solution in the search range — check that the cash flow series includes both a negative (call) and a positive (distribution) amount.",
    );
  }

  let mid = (low + high) / 2;
  for (let i = 0; i < maxIterations; i++) {
    mid = (low + high) / 2;
    const npvMid = npv(mid, flows);
    if (Math.abs(npvMid) < tolerance) return mid;
    if (Math.sign(npvMid) === Math.sign(npv(low, flows))) {
      low = mid;
    } else {
      high = mid;
    }
  }
  return mid;
}

/** Multiple on invested capital: total distributions / total capital called. */
export function moic(flows: CashFlow[]): number {
  const called = flows.filter((f) => f.amount < 0).reduce((s, f) => s + Math.abs(f.amount), 0);
  const distributed = flows.filter((f) => f.amount > 0).reduce((s, f) => s + f.amount, 0);
  if (called === 0) return 0;
  return distributed / called;
}

/** Cumulative cash flow series, for charting. */
export function cumulative(flows: CashFlow[]): { period: number; cumulative: number }[] {
  const sorted = [...flows].sort((a, b) => a.period - b.period);
  let running = 0;
  return sorted.map((f) => {
    running += f.amount;
    return { period: f.period, cumulative: running };
  });
}

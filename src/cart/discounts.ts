// Splits a basket-level discount across lines in proportion to their value.
// Must match larder-pricing (Rust) and larder-api (C#) to the cent, or the
// cart and the receipt disagree. All amounts are minor units (cents).
export function splitDiscount(lineTotals: number[], discount: number): number[] {
  const total = lineTotals.reduce((s, x) => s + x, 0);
  if (total === 0) return lineTotals.map(() => 0);
  const shares = lineTotals.map((x) => roundHalfEven((discount * x) / total));
  // Give any rounding remainder to the largest line so the shares add up.
  const remainder = discount - shares.reduce((s, x) => s + x, 0);
  const largest = lineTotals.indexOf(Math.max(...lineTotals));
  shares[largest] += remainder;
  return shares;
}

export function roundHalfEven(x: number): number {
  const floor = Math.floor(x);
  const diff = x - floor;
  if (diff > 0.5) return floor + 1;
  if (diff < 0.5) return floor;
  return floor % 2 === 0 ? floor : floor + 1;
}

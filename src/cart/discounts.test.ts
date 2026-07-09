import { describe, expect, it } from 'vitest';
import { roundHalfEven, splitDiscount } from './discounts';

describe('splitDiscount', () => {
  it('rounds half to even like the pricing service', () => {
    expect(roundHalfEven(2.5)).toBe(2);
    expect(roundHalfEven(3.5)).toBe(4);
  });

  it('always adds up to the discount', () => {
    const shares = splitDiscount([333, 333, 334], 100);
    expect(shares.reduce((s, x) => s + x, 0)).toBe(100);
  });
});

import { describe, expect, it } from 'vitest';
import { splitDiscount } from './discounts';

describe('splitDiscount', () => {
  it('always adds up to the discount', () => {
    const shares = splitDiscount([333, 333, 334], 100);
    expect(shares.reduce((s, x) => s + x, 0)).toBe(100);
  });
});

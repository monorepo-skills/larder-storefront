import { Button } from '@larder/ui';
import { useState } from 'react';
import { api } from '../api';
import { cart } from './cartStore';

export function PromoCodeForm() {
  const [code, setCode] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function apply() {
    setPending(true);
    setError(null);
    try {
      await api.applyPromoCode({ code, lines: cart.get() });
      setCode('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not apply code');
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); void apply(); }}>
      <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Promo code" />
      <Button type="submit" variant="outline" loading={pending} disabled={pending || !code}>Apply</Button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}

import { Button } from '@larder/ui';
import { useNavigate } from 'react-router-dom';
import { CartLine } from './CartLine';
import { cart, useCart } from './cartStore';
import { PromoCodeForm } from './PromoCodeForm';

export function CartDrawer() {
  const lines = useCart();
  const navigate = useNavigate();
  if (!lines.length) return null;
  return (
    <aside aria-label="Cart">
      <ul>
        {lines.map((line) => (
          <CartLine
            key={line.sku}
            line={line}
            onChange={(next) => cart.set(lines.map((l) => (l.sku === next.sku ? next : l)))}
            onRemove={() => cart.set(lines.filter((l) => l.sku !== line.sku))}
          />
        ))}
      </ul>
      <PromoCodeForm />
      <Button variant="secondary" onClick={() => cart.set([])}>Empty cart</Button>
      <Button variant="primary" onClick={() => navigate('/checkout')}>Checkout</Button>
    </aside>
  );
}

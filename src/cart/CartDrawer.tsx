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
            key={line.productId}
            line={line}
            onChange={(next) => cart.set(lines.map((l) => (l.productId === next.productId ? next : l)))}
            onRemove={() => cart.set(lines.filter((l) => l.productId !== line.productId))}
          />
        ))}
      </ul>
      <PromoCodeForm />
      <Button variant="outline" onClick={() => cart.set([])}>Empty cart</Button>
      <Button variant="solid" onClick={() => navigate('/checkout')}>Checkout</Button>
    </aside>
  );
}

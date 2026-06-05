import type { DeliverySlot } from '@larder/api-client';
import { Button, Modal } from '@larder/ui';
import { useEffect, useState } from 'react';
import { api } from '../api';
import { useCart } from '../cart/cartStore';
import { splitDiscount } from '../cart/discounts';
import { DeliverySlotPicker } from './DeliverySlotPicker';

export function CheckoutPage() {
  const lines = useCart();
  const [slots, setSlots] = useState<DeliverySlot[]>([]);
  const [slot, setSlot] = useState<string>();
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    void api.listDeliverySlots().then(setSlots);
  }, []);

  const totals = lines.map((l) => l.unitPriceMinor * l.quantity);
  const shares = splitDiscount(totals, 250);

  return (
    <main>
      <h1>Checkout</h1>
      <ul>
        {lines.map((l, i) => (
          <li key={l.productId}>{l.name}: {((totals[i] - shares[i]) / 100).toFixed(2)}</li>
        ))}
      </ul>
      <DeliverySlotPicker slots={slots} value={slot} onChange={setSlot} />
      <Button variant="solid" disabled={!slot} onClick={() => setConfirming(true)}>Place order</Button>
      <Modal open={confirming} title="Place order?" onClose={() => setConfirming(false)}>
        <Button variant="solid" onClick={() => void api.placeOrder({ lines, slotId: slot! })}>Confirm</Button>
        <Button variant="ghost" onClick={() => setConfirming(false)}>Cancel</Button>
      </Modal>
    </main>
  );
}

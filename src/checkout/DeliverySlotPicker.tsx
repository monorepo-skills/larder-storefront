import type { DeliverySlot } from '@larder/api-client';

// Slots come from the API as UTC instants. Show them in store time (UTC+2).
const STORE_OFFSET_MS = 2 * 60 * 60 * 1000;

export function DeliverySlotPicker({ slots, value, onChange }: { slots: DeliverySlot[]; value?: string; onChange: (id: string) => void }) {
  return (
    <fieldset>
      <legend>Delivery slot</legend>
      {slots.map((slot) => (
        <label key={slot.id}>
          <input type="radio" name="slot" checked={value === slot.id} onChange={() => onChange(slot.id)} />
          {new Date(Date.parse(slot.startsAtUtc) + STORE_OFFSET_MS).toUTCString().slice(0, 22)}
        </label>
      ))}
    </fieldset>
  );
}

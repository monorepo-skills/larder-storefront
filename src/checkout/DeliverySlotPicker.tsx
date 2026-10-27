import type { DeliverySlot } from '@larder/api-client';

// Slots come from the API as UTC instants. Format them in the store's zone, never the
// browser's, and never by adding a fixed offset: the offset changes twice a year.
const STORE_TIME_ZONE = 'Europe/Amsterdam';

const fmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: STORE_TIME_ZONE,
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
});

export function DeliverySlotPicker({ slots, value, onChange }: { slots: DeliverySlot[]; value?: string; onChange: (id: string) => void }) {
  return (
    <fieldset>
      <legend>Delivery slot</legend>
      {slots.map((slot) => (
        <label key={slot.id}>
          <input type="radio" name="slot" checked={value === slot.id} onChange={() => onChange(slot.id)} />
          {fmt.format(new Date(slot.startsAtUtc))}
        </label>
      ))}
    </fieldset>
  );
}

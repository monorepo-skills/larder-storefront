import type { CartLine as Line } from '@larder/api-client';
import { Button } from '@larder/ui';

interface Props {
  line: Line;
  onChange: (line: Line) => void;
  onRemove: () => void;
}

export function CartLine({ line, onChange, onRemove }: Props) {
  return (
    <li>
      <span>{line.name}</span> × {line.quantity}
      <label>
        <input
          type="checkbox"
          checked={line.allowSubstitution}
          onChange={(e) => onChange({ ...line, allowSubstitution: e.target.checked })}
        />
        Allow a similar item if this is out of stock
      </label>
      <Button variant="ghost" onClick={onRemove}>Remove</Button>
    </li>
  );
}

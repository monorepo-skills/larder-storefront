import type { CartLine as Line } from '@larder/api-client';
import { Button } from '@larder/ui';

interface Props {
  line: Line;
  onRemove: () => void;
}

export function CartLine({ line, onRemove }: Props) {
  return (
    <li>
      <span>{line.name}</span> × {line.quantity}
      <Button variant="ghost" onClick={onRemove}>Remove</Button>
    </li>
  );
}

import type { Product } from '@larder/api-client';
import { Button, Toast } from '@larder/ui';
import { useEffect, useState } from 'react';
import { api } from '../api';
import { addToCart } from '../cart/addToCart';
import { ProductLink } from './ProductLink';

export function CatalogPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    void api.listProducts().then(setProducts);
  }, []);

  return (
    <main>
      <h1>Fresh today</h1>
      <ul>
        {products.map((p) => (
          <li key={p.productId}>
            <ProductLink product={p} />
            <Button variant="solid" disabled={!p.inStock} onClick={() => void addToCart(p).then(setMessage)}>Add</Button>
          </li>
        ))}
      </ul>
      {message && <Toast tone="danger" message={message} onDismiss={() => setMessage(null)} />}
    </main>
  );
}

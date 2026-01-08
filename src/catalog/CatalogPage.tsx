import type { Product } from '@larder/api-client';
import { Button } from '@larder/ui';
import { useEffect, useState } from 'react';
import { api } from '../api';
import { addToCart } from '../cart/addToCart';
import { ProductLink } from './ProductLink';

export function CatalogPage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    void api.listProducts().then(setProducts);
  }, []);

  return (
    <main>
      <h1>Fresh today</h1>
      <ul>
        {products.map((p) => (
          <li key={p.sku}>
            <ProductLink product={p} />
            <Button variant="primary" disabled={!p.inStock} onClick={() => void addToCart(p)}>Add</Button>
          </li>
        ))}
      </ul>
    </main>
  );
}

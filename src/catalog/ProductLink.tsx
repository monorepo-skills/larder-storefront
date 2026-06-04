import type { Product } from '@larder/api-client';
import { Link } from 'react-router-dom';

export function ProductLink({ product }: { product: Product }) {
  return <Link to={`/products/${product.productId}`}>{product.name}</Link>;
}

import type { Product } from '@larder/api-client';
import { api } from '../api';
import { cart } from './cartStore';

export async function addToCart(product: Product): Promise<string | null> {
  const line = await api.addCartLine({ productId: product.productId, quantity: 1 });
  cart.set([...cart.get(), line]);
  return null;
}

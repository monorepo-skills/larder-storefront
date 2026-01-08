import { Route, Routes } from 'react-router-dom';
import { CartDrawer } from './cart/CartDrawer';
import { CatalogPage } from './catalog/CatalogPage';
import { CheckoutPage } from './checkout/CheckoutPage';

export function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<CatalogPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
      </Routes>
      <CartDrawer />
    </>
  );
}

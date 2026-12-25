import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CartProvider } from './cart/CartProvider';
import { AppLayout } from './layout/AppLayout';
import { CartPage } from './pages/CartPage';
import { CatalogPage } from './pages/CatalogPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppLayout>
          <Routes>
            <Route path="/" element={<CatalogPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/orders/:id" element={<OrderConfirmationPage />} />
          </Routes>
        </AppLayout>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;

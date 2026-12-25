import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CartProvider } from './cart/CartContext';
import { AppLayout } from './layout/AppLayout';
import { CartPage } from './pages/CartPage';
import { CatalogPage } from './pages/CatalogPage';

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppLayout>
          <Routes>
            <Route path="/" element={<CatalogPage />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </AppLayout>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;

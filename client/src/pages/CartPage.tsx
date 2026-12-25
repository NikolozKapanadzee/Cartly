import { Link } from 'react-router-dom';
import { CartItemRow } from '../components/CartItemRow';
import { CartSummary } from '../components/CartSummary';
import { useCart } from '../cart/useCart';
import { InfoMessage } from '../messages/info-messages';

export function CartPage() {
  const { items } = useCart();

  if (items.length === 0) {
    return (
      <>
        <h1 className="mb-2 text-3xl font-semibold text-stone-900">Cart</h1>
        <p className="text-stone-500">
          {InfoMessage.CART_EMPTY}{' '}
          <Link to="/" className="text-stone-900 underline">
            Browse products
          </Link>
        </p>
      </>
    );
  }

  return (
    <>
      <h1 className="mb-8 text-3xl font-semibold text-stone-900">Cart</h1>
      <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
        <ul className="rounded-2xl border border-stone-200 bg-white px-4 shadow-sm">
          {items.map((item) => (
            <CartItemRow key={item.productId} item={item} />
          ))}
        </ul>
        <CartSummary />
      </div>
    </>
  );
}

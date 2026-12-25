import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../cart/useCart';

export function Header() {
  const { itemCount } = useCart();

  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link
          to="/"
          className="cursor-pointer text-xl font-semibold tracking-tight text-stone-900"
        >
          Cartly
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? 'cursor-pointer text-stone-900'
                : 'cursor-pointer text-stone-500 hover:text-stone-900'
            }
            end
          >
            Catalog
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              isActive
                ? 'cursor-pointer text-stone-900'
                : 'cursor-pointer text-stone-500 hover:text-stone-900'
            }
          >
            Cart{itemCount > 0 ? ` (${itemCount})` : ''}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

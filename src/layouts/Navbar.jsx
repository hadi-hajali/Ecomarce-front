import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ChevronDown, Menu, Search, ShoppingCart, User, X } from "lucide-react";
import Container from "../components/ui/Container";
import { useCart } from "../context/CartContext";

const links = [
  { to: "/about", label: "About" },
  { to: "/products", label: "Explore" },
];

const categories = ["T-Shirts", "Hoodies", "Sweaters", "Accessories"];

const linkClass = ({ isActive }) =>
  `text-sm transition-colors hover:text-ink ${isActive ? "text-ink" : "text-muted"}`;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-100 bg-white">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <span className="flex size-7 items-center justify-center rounded-full bg-ink text-xs text-white">
            E
          </span>
          Ecommerce
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>

          <div className="group relative">
            <button className="flex items-center gap-1 text-sm text-muted hover:text-ink">
              Categories <ChevronDown className="size-3.5" />
            </button>

            <ul className="invisible absolute left-0 top-full w-40 rounded-md border border-neutral-100 bg-white py-2 opacity-0 shadow-sm transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              {categories.map((c) => (
                <li key={c}>
                  <a
                    href="#"
                    className="block px-4 py-1.5 text-sm text-muted hover:text-ink"
                  >
                    {c}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <label className="relative hidden sm:block">
            <span className="sr-only">Search products</span>

            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />

            <input
              type="search"
              placeholder="Search products"
              className="w-44 rounded-md bg-surface py-2 pl-9 pr-3 text-sm outline-none focus:ring-1 focus:ring-ink"
            />
          </label>

          {/* Shopping Cart */}
          <Link
            to="/cart"
            className="relative"
            aria-label={`Cart (${cartCount} items)`}
            onClick={() => setOpen(false)}
          >
            <ShoppingCart className="size-5" />

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[10px] text-white">
                {cartCount}
              </span>
            )}
          </Link>

          <button aria-label="Account">
            <User className="size-5" />
          </button>

          <button
            className="md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </button>
        </div>
      </Container>

      {open && (
        <nav
          className="border-t border-neutral-100 md:hidden"
          aria-label="Mobile"
        >
          <Container className="flex flex-col gap-3 py-4">
            <NavLink
              to="/"
              end
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              Home
            </NavLink>

            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </NavLink>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}
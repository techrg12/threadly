import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import cartIcon from "../assets/images/carticon.svg";
import userIcon from "../assets/images/usericon.svg";
import Container from "../common/Container";
import Logo from "../common/Logo";
import { useProducts } from "../hooks/useProducts";
import useAuthStore from "../stores/AuthStore";
import useCartStore from "../stores/CartStore";
import { formatPrice } from "../utils/Pricing";

const links = [
  { to: "/shop", label: "Shop" },
  { to: "/shop?onsale=true", label: "On Sale" },
  { to: "/newarrivals", label: "New Arrivals" },
  { to: "/brands", label: "Brands" },
  { to: "/contact", label: "Contact" },
];

const Header = () => {
  const { data } = useProducts();
  const navigate = useNavigate();
  const location = useLocation();
  const cartItems = useCartStore((state) => state.items);
  const currentUser = useAuthStore((state) => state.user);
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const results = search.trim()
    ? (data ?? []).filter((item) => item.title.toLowerCase().includes(search.toLowerCase())).slice(0, 5)
    : [];

  // "On Sale" and "Shop" share the /shop path, so we also check the URL query
  const isActive = (to: string) => {
    const onSalePage = location.search.includes("onsale=true");
    if (to === "/shop?onsale=true") return location.pathname === "/shop" && onSalePage;
    if (to === "/shop") return location.pathname === "/shop" && !onSalePage;
    return location.pathname === to;
  };

  const closeSearch = () => {
    setSearch("");
    setSearchOpen(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/shop?q=${encodeURIComponent(search)}`);
    closeSearch();
  };

  return (
    <header className="sticky top-0 z-100 border-b border-black/10 bg-white">
      <p className="bg-black py-2 text-center text-xs tracking-wide text-white">
        Use code <b>THREAD20</b> for 20% off · <Link to="/shop" className="underline">Shop now</Link>
      </p>

      {/* logo left, menu in the middle, icons right */}
      <Container className="grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-3">
        <div className="flex items-center gap-3">
          <button type="button" aria-label="Open menu" className="cursor-pointer text-2xl lg:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </button>
          <Link to="/"><Logo /></Link>
        </div>

        <nav className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {links.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  aria-current={isActive(link.to) ? "page" : undefined}
                  className={`relative py-2 text-[15px] after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:rounded-full after:bg-accent after:transition-transform ${isActive(link.to) ? "text-black after:scale-x-100" : "text-black/60 after:scale-x-0 hover:text-black hover:after:scale-x-100"}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-start-3 flex items-center justify-end gap-5">
          <button type="button" aria-label="Search" onClick={() => setSearchOpen(!searchOpen)} className="cursor-pointer">
            <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </button>

          <div className="group relative h-6 w-6">
            <Link to={currentUser ? "/account" : "/login"}><img src={userIcon} alt="Account" /></Link>
            <ul className="absolute right-0 top-full hidden min-w-[150px] flex-col gap-3 rounded-lg border border-black/10 bg-white p-4 text-sm group-hover:flex group-focus-within:flex">
              {currentUser ? (
                <>
                  <li><Link to="/account" className="hover:underline">My Account</Link></li>
                  <li><Link to="/orders" className="hover:underline">My Orders</Link></li>
                </>
              ) : (
                <>
                  <li><Link to="/login" className="hover:underline">Sign In</Link></li>
                  <li><Link to="/register" className="hover:underline">Register</Link></li>
                </>
              )}
            </ul>
          </div>

          <Link to="/cart" className="relative h-6 w-6">
            <img src={cartIcon} alt="Cart" className="h-full w-full" />
            {cartItems.length > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
                {cartItems.length}
              </span>
            )}
          </Link>
        </div>
      </Container>

      {/* search bar opens under the header */}
      {searchOpen && (
        <div className="absolute left-0 top-full w-full border-b border-black/10 bg-white py-4 shadow-lg">
          <div className="mx-auto max-w-2xl px-4">
            <form onSubmit={handleSearch} onKeyDown={(e) => e.key === "Escape" && closeSearch()} className="flex items-center gap-3">
              <input
                autoFocus
                aria-label="Search products"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-11 w-full rounded-lg border border-black/20 px-4 focus:border-black focus:outline-none"
              />
              <button type="button" aria-label="Close search" onClick={closeSearch} className="cursor-pointer text-xl">✕</button>
            </form>
            {results.map((item) => (
              <Link key={item.id} to={`/product/${item.id}`} onClick={closeSearch} className="mt-2 flex items-center gap-3 rounded-lg p-2 hover:bg-surface">
                <img src={item.image} alt="" className="h-12 w-12 rounded object-cover" />
                <span className="flex-1">{item.title}</span>
                <span className="text-sm font-semibold">{formatPrice(item.price)}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* For mobile */}
      {menuOpen && (
        <nav className="border-t border-black/10 px-4 py-3 lg:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive(link.to) ? "page" : undefined}
                  className={`block rounded-lg px-3 py-2 ${isActive(link.to) ? "border-l-4 border-accent bg-surface font-bold" : "text-black/60"}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;

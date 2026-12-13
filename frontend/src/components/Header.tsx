import { Link, useNavigate } from "react-router-dom";
import CustomInput from "../common/CustomInput";
import Container from "../common/Container";
import cart from "../assets/images/carticon.svg";
import userIcon from "../assets/images/usericon.svg";
import useCartStore from "../stores/CartStore";
import { useState } from "react";
import useAuthStore from "../stores/AuthStore";
import { useProducts } from "../hooks/useProducts";

const Header = () => {
  const { data } = useProducts();
  const navigate = useNavigate();
  const cartItems = useCartStore((state) => state.items);
  const user = useAuthStore((state) => state.user);
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const results = search.trim()
    ? (data ?? []).filter((item) => item.title.toLowerCase().includes(search.toLowerCase())).slice(0, 6)
    : [];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/shop?q=${encodeURIComponent(search)}`);
    setSearch("");
  };

  const links = [
    { to: "/shop", label: "Shop" },
    { to: "/shop?onsale=true", label: "On Sale" },
    { to: "/newarrivals", label: "New Arrivals" },
    { to: "/brands", label: "Brands" },
    { to: "/contact", label: "Contact Us" },
  ];

  return (
    <header className="sticky top-0 z-100 border-b border-(--border) bg-white">
      <div className="bg-black h-9.5 flex justify-center items-center">
        <p className="text-[12px] md:text-[14px] text-white ">
          Use code THREAD20 for 20% off. <Link to="/shop" className="underline">Shop Now</Link>
        </p>
      </div>
      <Container className="flex items-center h-[76px] gap-3 lg:gap-[40px]">
        <button type="button" aria-label="Open menu" className="text-2xl lg:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
        <Link
          to="/"
          className="text-xl font-semibold text-(--text-h) no-underline"
        >
          <span className="text-[20px] md:text-[32px] text-black font-bold">Threadly</span>
        </Link>
        {/* For desktop */}
        <nav className="hidden lg:flex">
          <ul className="flex items-center gap-6">
            {links.map((link) => (
              <li key={link.to} className="whitespace-nowrap">
                <Link to={link.to} className="text-black hover:opacity-70">{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <form onSubmit={handleSearch} className="relative ml-auto w-full min-w-0">
          <CustomInput
            className="h-12 w-full bg-[#F0F0F0] rounded-[62px] pl-12 pr-4"
            name="search"
            type="text"
            placeholder="Search..."
            hasPreIcon={true}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {results.length > 0 && (
            <ul className="absolute left-0 top-12 w-full rounded-[10px] border border-black/10 bg-white p-2 shadow-lg">
              {results.map((item) => (
                <li key={item.id}>
                  <Link to={`/product/${item.id}`} onClick={() => setSearch("")} className="block rounded p-2 hover:bg-[#F0F0F0]">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </form>

        <div className="flex items-center gap-3 lg:gap-6">
          <Link to="/cart" className="w-6 h-6 relative flex gap-3 hover:opacity-85">
            <img className="w-full h-full " src={cart} alt="Cart" />
            {cartItems.length > 0 && <span className="absolute w-5 h-5 font-bold flex items-center justify-center -top-2 right-2 bg-red-500 text-white rounded-full">{cartItems.length}</span>}
          </Link>

          <div className="group w-6 h-6 cursor-pointer relative">
            <img src={userIcon} alt="User" className="" />
            {/* Wrapper with padding creates an invisible 'bridge' so hover doesn't break */}
            <div className="hidden group-hover:block absolute right-0 top-full pt-2">
              <ul className="flex flex-col gap-4 bg-white border-[1px] border-[#000000]/10 min-w-[130px] py-[20px] px-[15px] rounded-[10px]">
                {user ? (
                  <>
                    <li><Link to="/account" className="hover:opacity-70">My Account</Link></li>
                    <li><Link to="/orders" className="hover:opacity-70">My Orders</Link></li>
                  </>
                ) : (
                  <>
                    <li><Link to="/login" className="hover:opacity-70">Sign In</Link></li>
                    <li><Link to="/register" className="hover:opacity-70">Register</Link></li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>
      </Container>
      {/* For mobile */}
      {menuOpen && (
        <nav className="border-t border-black/10 px-4 py-3 lg:hidden">
          <ul className="flex flex-col gap-3">
            {links.map((link) => (
              <li key={link.to}>
                <Link to={link.to} onClick={() => setMenuOpen(false)} className="block text-black">{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;

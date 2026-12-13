import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumbs from "../../common/Breadcrumbs";
import Container from "../../common/Container";
import OrderSummary from "../../common/OrderSummary";
import QuantityStepper from "../../common/QuantityStepper";
import useCartStore from "../../stores/CartStore";
import { formatPrice, PROMO_CODE } from "../../utils/Pricing";

const CartPage = () => {
  const { items, promo, setPromo, removeItem, setCount } = useCartStore((state) => state);
  const [code, setCode] = useState(promo);
  const [error, setError] = useState("");

  const applyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const value = code.trim().toUpperCase();
    const valid = value === PROMO_CODE;
    setPromo(valid ? value : "");
    setError(valid ? "" : "That promo code is not valid.");
  };

  if (items.length === 0) {
    return (
      <Container className="mb-20 mt-10">
        <div className="flex flex-col items-center rounded-[20px] border border-neutral-100 bg-neutral-50/50 px-4 py-20 text-center">
          <h2 className="mb-2 text-2xl font-bold text-black">Your Cart is Empty</h2>
          <p className="mb-8 max-w-sm text-sm text-neutral-500">Looks like you haven't added any products yet.</p>
          <Link to="/shop" className="rounded-full bg-black px-10 py-4 font-semibold text-white">Go To Shop</Link>
        </div>
      </Container>
    );
  }

  return (
    <Container className="mb-20 mt-6">
      <Breadcrumbs current="Cart" />
      <h1 className="mb-6 text-[32px] font-bold text-black md:text-[40px]">Your Cart</h1>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <ul className="h-fit divide-y divide-black/10 rounded-[20px] border border-black/10 px-4 lg:col-span-7">
          {items.map((item) => (
            <li key={item.key} className="flex gap-4 py-5">
              <Link to={`/product/${item.id}`} className="shrink-0">
                <img src={item.image} alt={item.title} className="h-24 w-24 rounded-[10px] object-cover md:h-[124px] md:w-[124px]" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex justify-between gap-3">
                  <h2 className="font-bold text-black md:text-[20px]">{item.title}</h2>
                  <button type="button" aria-label={`Remove ${item.title}`} onClick={() => removeItem(item.key)} className="cursor-pointer text-[#FF0000]">
                    <i className="fa fa-trash" aria-hidden="true" />
                  </button>
                </div>
                <p className="text-sm">Size: <span className="text-black/60">{item.size}</span></p>
                <p className="flex items-center gap-2 text-sm">
                  Color: <span className="h-4 w-4 rounded-full border border-black/20" style={{ backgroundColor: item.color }} />
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xl font-bold text-black">{formatPrice(item.price)}</p>
                  <QuantityStepper value={item.count} onChange={(count) => setCount(item.key, count)} />
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="h-fit rounded-[20px] border border-black/10 px-4 py-6 lg:col-span-5">
          <h2 className="mb-6 text-[24px] font-bold text-black">Order Summary</h2>
          <OrderSummary>
            <form onSubmit={applyPromo} className="mt-6 flex gap-3">
              <input
                aria-label="Promo code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={`Add promo code (try ${PROMO_CODE})`}
                className="h-12 min-w-0 flex-1 rounded-full border border-black/10 px-4"
              />
              <button type="submit" className="h-12 cursor-pointer rounded-full bg-black px-6 text-white">Apply</button>
            </form>
            {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
            <Link to="/checkout" className="mt-4 flex h-12 w-full items-center justify-center rounded-full bg-black text-white">
              Go To Checkout
            </Link>
          </OrderSummary>
        </div>
      </div>
    </Container>
  );
};

export default CartPage;

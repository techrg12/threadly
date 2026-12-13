import type { ReactNode } from "react";
import { getTotals, formatPrice } from "../utils/Pricing";
import useCartStore from "../stores/CartStore";

const OrderSummary = ({ children }: { children?: ReactNode }) => {
  const { items, promo } = useCartStore((state) => state);
  const { subTotal, discount, deliveryFee, total } = getTotals(items, promo);

  return (
    <>
      <div className="flex flex-col gap-4">
        <p className="flex justify-between"><span>Subtotal</span><span>{formatPrice(subTotal)}</span></p>
        <p className="flex justify-between">
          <span>Discount{discount > 0 && " (-20%)"}</span>
          <span className="text-red-500">-{formatPrice(discount)}</span>
        </p>
        <p className="flex justify-between"><span>Delivery Fee</span><span>{formatPrice(deliveryFee)}</span></p>
      </div>
      <div className="my-6 h-px w-full bg-[#E5E4E7]" />
      <p className="flex justify-between text-lg font-bold text-black"><span>Total</span><span>{formatPrice(total)}</span></p>
      {children}
    </>
  );
};

export default OrderSummary;

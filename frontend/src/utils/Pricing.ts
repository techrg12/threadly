import type { CartItem } from "../types/Products";

export const PROMO_CODE = "THREAD20";
export const DELIVERY_FEE = 15;
export const FREE_DELIVERY_OVER = 200;

export const formatPrice = (value: number) => `$${value.toFixed(2)}`;

export const getTotals = (items: CartItem[], promo: string) => {
  const subTotal = items.reduce((sum, item) => sum + item.price * item.count, 0);
  const discount = promo === PROMO_CODE ? subTotal * 0.2 : 0;
  const deliveryFee = subTotal === 0 || subTotal >= FREE_DELIVERY_OVER ? 0 : DELIVERY_FEE;
  return { subTotal, discount, deliveryFee, total: subTotal - discount + deliveryFee };
};

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, CartProduct } from "../types/Products";

interface CartState {
  items: CartItem[];
  promo: string;
  addItem: (product: CartProduct) => void;
  removeItem: (key: string) => void;
  setCount: (key: string, count: number) => void;
  setPromo: (code: string) => void;
  clear: () => void;
}

const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      promo: "",
      addItem: (product) =>
        set((state) => {
          const key = `${product.id}-${product.color}-${product.size}`;
          const exists = state.items.some((item) => item.key === key);
          return {
            items: exists
              ? state.items.map((item) =>
                  item.key === key ? { ...item, count: item.count + product.count } : item,
                )
              : [...state.items, { ...product, key }],
          };
        }),
      removeItem: (key) =>
        set((state) => ({ items: state.items.filter((item) => item.key !== key) })),
      setCount: (key, count) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.key === key ? { ...item, count: Math.max(1, count) } : item,
          ),
        })),
      setPromo: (promo) => set({ promo }),
      clear: () => set({ items: [], promo: "" }),
    }),
    { name: "shopco-cart" },
  ),
);

export default useCartStore;

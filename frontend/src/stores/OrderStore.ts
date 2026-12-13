import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Order } from "../types/Products";

interface OrderState {
  orders: Order[];
  addOrder: (order: Order) => void;
}

const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      orders: [],
      addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
    }),
    { name: "shopco-orders" },
  ),
);

export default useOrderStore;

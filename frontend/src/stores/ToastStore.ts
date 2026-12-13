// Small popup message, e.g. "Added to cart"
import { create } from "zustand";

interface ToastState {
  message: string;
  show: (message: string) => void;
}

const useToastStore = create<ToastState>((set) => ({
  message: "",
  show: (message) => {
    set({ message });
    setTimeout(() => set({ message: "" }), 3000);
  },
}));

export default useToastStore;

import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCartStore = create(
  persist(
    (set, get) => ({
      cart: [],

      // Add product to cart
      addToCart: (product) => {
        const cart = get().cart;
        const existing = cart.find((item) => item.id === product.id);

        if (existing) {
          set({
            cart: cart.map((item) =>
              item.id === product.id
                ? { ...item, qty: item.qty + 1 }
                : item
            ),
          });
        } else {
          set({
            cart: [...cart, { ...product, qty: 1 }],
          });
        }
      },

      // Remove product
      removeFromCart: (id) => {
        set({
          cart: get().cart.filter((item) => item.id !== id),
        });
      },

      // Increase qty
      increaseQty: (id) => {
        set({
          cart: get().cart.map((item) =>
            item.id === id ? { ...item, qty: item.qty + 1 } : item
          ),
        });
      },

      // Decrease qty
      decreaseQty: (id) => {
        set({
          cart: get().cart.map((item) =>
            item.id === id && item.qty > 1
              ? { ...item, qty: item.qty - 1 }
              : item
          ),
        });
      },

      // Clear cart
      clearCart: () => {
        set({ cart: [] });
      },

      // Get total items
      getTotalItems: () => {
        return get().cart.reduce((acc, item) => acc + item.qty, 0);
      },

      // Get total price
      getTotalPrice: () => {
        return get().cart.reduce((acc, item) => acc + item.price * item.qty, 0);
      },
    }),
    {
      name: "cart-storage", // key in localStorage
    }
  )
);

export default useCartStore;

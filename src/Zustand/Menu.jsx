import { create } from "zustand";
import { persist } from "zustand/middleware";

const useMenu = create(
  persist(
    (set) => ({
      data: [],
      error: null,
      loading: false,

      fetchMenu: async () => {
        set({ loading: true, error: null });
        try {
          const res = await fetch("https://pwa-backend-7683.onrender.com/api/menu");
          if (!res.ok) throw new Error("Failed to fetch menu");
          const json = await res.json();

          set({ data: json, loading: false });
        } catch (err) {
          set({ error: err.message, loading: false });
        }
      },
    }),
    {
      name: "menu", // key in localStorage
    }
  )
);

export default useMenu;

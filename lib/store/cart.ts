import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Cart, CartItem } from "@/types";

interface CartState extends Cart {
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getItem: (productId: string) => CartItem | undefined;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      totalItems: 0,
      totalPrice: 0,

      addItem: (item) => {
        const existingItem = get().items.find((i) => i.productId === item.productId);

        if (existingItem) {
          set((state) => {
            const items = state.items.map((i) =>
              i.productId === item.productId ? { ...i, quantity: i.quantity + 1 } : i
            );
            return {
              items,
              totalItems: items.reduce((sum, i) => sum + i.quantity, 0),
              totalPrice: items.reduce(
                (sum, i) => sum + (i.discountPrice || i.price) * i.quantity,
                0
              ),
            };
          });
        } else {
          set((state) => {
            const items = [...state.items, { ...item, quantity: 1 }];
            return {
              items,
              totalItems: items.reduce((sum, i) => sum + i.quantity, 0),
              totalPrice: items.reduce(
                (sum, i) => sum + (i.discountPrice || i.price) * i.quantity,
                0
              ),
            };
          });
        }
      },

      removeItem: (productId) => {
        set((state) => {
          const items = state.items.filter((i) => i.productId !== productId);
          return {
            items,
            totalItems: items.reduce((sum, i) => sum + i.quantity, 0),
            totalPrice: items.reduce(
              (sum, i) => sum + (i.discountPrice || i.price) * i.quantity,
              0
            ),
          };
        });
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }

        set((state) => {
          const items = state.items.map((i) =>
            i.productId === productId ? { ...i, quantity } : i
          );
          return {
            items,
            totalItems: items.reduce((sum, i) => sum + i.quantity, 0),
            totalPrice: items.reduce(
              (sum, i) => sum + (i.discountPrice || i.price) * i.quantity,
              0
            ),
          };
        });
      },

      clearCart: () => {
        set({ items: [], totalItems: 0, totalPrice: 0 });
      },

      getItem: (productId) => {
        return get().items.find((i) => i.productId === productId);
      },
    }),
    {
      name: "cart-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

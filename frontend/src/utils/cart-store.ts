import { create } from "zustand";
import { CartItem } from "./types";
import { Format } from "@/data/albums";
import { persist, createJSONStorage } from "zustand/middleware";
import Storage from "expo-sqlite/kv-store";

type CartState = {
  albumList: CartItem[];
  addAlbum: (album: CartItem) => void;
  removeAlbum: (albumId: string, albumFormat: Format) => void;
  increaseQuantity: (albumId: string, albumFormat: Format) => void;
  /** Removes the line when its quantity would drop to 0. */
  decreaseQuantity: (albumId: string, albumFormat: Format) => void;
  clearCart: () => void;
};

function isSameLine(item: CartItem, albumId: string, albumFormat: Format) {
  return item.id === albumId && item.format === albumFormat;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      albumList: [],
      addAlbum: (album) =>
        set((state) => {
          const existing = state.albumList.find((innerAlbum) =>
            isSameLine(innerAlbum, album.id, album.format),
          );
          if (!existing) return { albumList: [...state.albumList, album] };
          return {
            albumList: state.albumList.map((innerAlbum) =>
              innerAlbum === existing
                ? {
                    ...innerAlbum,
                    quantity: innerAlbum.quantity + album.quantity,
                  }
                : innerAlbum,
            ),
          };
        }),
      removeAlbum: (albumId, albumFormat) =>
        set((state) => ({
          // filter keeps what returns true: keep everything that is NOT this line.
          albumList: state.albumList.filter(
            (item) => !isSameLine(item, albumId, albumFormat),
          ),
        })),
      increaseQuantity: (albumId, albumFormat) =>
        set((state) => ({
          albumList: state.albumList.map((item) =>
            isSameLine(item, albumId, albumFormat)
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        })),
      decreaseQuantity: (albumId, albumFormat) =>
        set((state) => ({
          albumList: state.albumList
            .map((item) =>
              isSameLine(item, albumId, albumFormat)
                ? { ...item, quantity: item.quantity - 1 }
                : item,
            )
            .filter((item) => item.quantity > 0),
        })),
      clearCart: () => set({ albumList: [] }),
    }),
    {
      name: "cart-storage",
      storage: createJSONStorage(() => Storage),
      version: 1,
    },
  ),
);

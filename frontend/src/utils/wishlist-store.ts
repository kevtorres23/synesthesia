import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import Storage from "expo-sqlite/kv-store";
import { Format } from "@/data/albums";
import { WishlistItem } from "./types";

type WishlistState = {
  /** Newest first, so the list order is "recently added". */
  items: WishlistItem[];
  /** Saves the album, or removes it if it's already saved. */
  toggleAlbum: (albumId: string, albumFormat: Format) => void;
  removeAlbum: (albumId: string) => void;
};

// TODO: move the wishlist to Supabase once auth is set up, so it follows the user across devices.
export const useWishlist = create<WishlistState>()(
  persist(
    (set) => ({
      items: [],
      toggleAlbum: (albumId, albumFormat) =>
        set((state) => {
          const isSaved = state.items.some((item) => item.id === albumId);
          return {
            items: isSaved
              ? state.items.filter((item) => item.id !== albumId)
              : [{ id: albumId, format: albumFormat }, ...state.items],
          };
        }),
      removeAlbum: (albumId) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== albumId),
        })),
    }),
    {
      name: "wishlist-storage",
      storage: createJSONStorage(() => Storage),
      version: 1,
    },
  ),
);

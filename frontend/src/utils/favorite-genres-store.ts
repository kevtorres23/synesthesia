import Storage from "expo-sqlite/kv-store";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { FavoriteGenre } from "@/data/favorite-genres";
import { currentUser } from "@/data/user";

type FavoriteGenresState = {
  /** In the order they were picked. */
  genres: FavoriteGenre[];
  saveGenres: (genres: FavoriteGenre[]) => void;
};

// TODO: move these to Supabase once auth is set up (it needs a table linking users to genres).
export const useFavoriteGenres = create<FavoriteGenresState>()(
  persist(
    (set) => ({
      genres: currentUser.favoriteGenres,
      saveGenres: (genres) => set({ genres }),
    }),
    {
      name: "favorite-genres-storage",
      storage: createJSONStorage(() => Storage),
      version: 1,
    },
  ),
);

import { create } from "zustand";
import { CartItem } from "./types";
import { Format } from "@/data/albums";

type CartState = {
  albumList: CartItem[];
  addAlbum: (album: CartItem) => void;
  removeAlbum: (albumId: string, albumFormat: Format) => void;
};

export const useCart = create<CartState>()((set) => ({
  albumList: [],
  addAlbum: (album) =>
    set((state) => {
      const existing = state.albumList.find(
        (innerAlbum) =>
          album.id === innerAlbum.id && album.format === innerAlbum.format,
      );
      if (!existing) return { albumList: [...state.albumList, album] };
      return {
        albumList: state.albumList.map((innerAlbum) => innerAlbum === existing ? { ...innerAlbum, quantity: innerAlbum.quantity + album.quantity } : innerAlbum
        ),
      };
    }),
  removeAlbum: (albumId, albumFormat) =>
    set((state) => ({
      albumList: state.albumList.filter((a) => a.id !== albumId && a.format !== albumFormat),
    })),
}));

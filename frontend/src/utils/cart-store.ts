import { create } from "zustand";
import { CartAlbum } from "./types";

type CartState = {
    albumList: CartAlbum[],
    addAlbum: (prevList: CartAlbum[], album: CartAlbum) => void;
    removeAlbum: (prevList: CartAlbum[], albumId: string) => void;
};

export const useCart = create<CartState>()((set) => ({
    albumList: [],
    addAlbum: (prevList, album) => set(() => ({albumList: [...prevList, album]})),
    removeAlbum: (prevList, albumId) => set(() => ({albumList: prevList.filter((a) => a.id != albumId)}))
}));
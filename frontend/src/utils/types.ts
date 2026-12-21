// DECLARATION OF GLOBALLY USED TYPES.

import type { ImageProps } from "react-native";

export type CartAlbum = {
    id?: string,
    name?: string,
    cover?: ImageProps["source"],
    quantity?: number,
    price?: number,
};

// DECLARATION OF GLOBALLY USED TYPES.

import { Format } from "@/data/albums";

export type CartItem = {
    id: string,
    format: Format,
    quantity: number,
};

export type WishlistItem = {
    id: string,
    /** Format selected on Album Details when the album was saved. */
    format: Format,
};

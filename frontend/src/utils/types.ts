// DECLARATION OF GLOBALLY USED TYPES.

import { Format } from "@/data/albums";
import type { ImageProps } from "react-native";

export type CartItem = {
    id: string,
    format: Format,
    quantity: number,
};

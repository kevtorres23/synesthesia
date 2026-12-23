import { albums } from "@/data/albums";
import { useCart } from "@/utils/cart-store";

// Placeholder pricing rules until checkout runs through Stripe/Supabase.
// 8% matches the Figma numbers ($5.76 of taxes on a $71.96 subtotal).
export const SHIPPING_CENTS = 499;
export const TAX_RATE = 0.08;

/** pluralize(1, "item") → "1 item", pluralize(3, "item") → "3 items" */
export function pluralize(count: number, word: string) {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}

// One source of truth for the cart's lines and money math, shared by the
// Cart and Checkout screens so their totals can never disagree.
export function useCartSummary() {
  const cartList = useCart((state) => state.albumList);

  // The store only keeps ids: join each line with the catalog to get the
  // title, cover and price. Lines whose album no longer exists are skipped.
  const lines = cartList.flatMap((item) => {
    const album = albums.find((a) => a.id === item.id);
    return album ? [{ ...item, album }] : [];
  });

  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.album.priceCents * line.quantity, 0);
  const shipping = SHIPPING_CENTS;
  const taxes = Math.round(subtotal * TAX_RATE);
  const total = subtotal + shipping + taxes;

  return { lines, itemCount, subtotal, shipping, taxes, total };
}

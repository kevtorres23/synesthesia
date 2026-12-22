import { create } from "zustand";
import { currentUser, type PaymentMethod } from "@/data/user";

// Which saved card the user picked on the payment method sheet. Not persisted:
// once Stripe is set up, the default card will come from the Stripe customer.
type PaymentState = {
  selectedId: string;
  select: (id: string) => void;
};

export const usePayment = create<PaymentState>()((set) => ({
  selectedId: currentUser.paymentMethods[0].id,
  select: (id) => set({ selectedId: id }),
}));

/** The selected saved card, falling back to the default one. */
export function useSelectedPaymentMethod(): PaymentMethod {
  const selectedId = usePayment((state) => state.selectedId);
  const cards = currentUser.paymentMethods;
  return cards.find((card) => card.id === selectedId) ?? cards[0];
}

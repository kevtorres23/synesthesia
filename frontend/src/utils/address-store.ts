import Storage from "expo-sqlite/kv-store";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { currentUser, type ShippingAddress } from "@/data/user";

type AddressState = {
  address: ShippingAddress;
  saveAddress: (address: ShippingAddress) => void;
};

// TODO: move the address to Supabase (shipping_address table) once auth is set up.
export const useAddress = create<AddressState>()(
  persist(
    (set) => ({
      address: currentUser.shippingAddress,
      saveAddress: (address) => set({ address }),
    }),
    {
      name: "address-storage",
      storage: createJSONStorage(() => Storage),
      version: 1,
    },
  ),
);

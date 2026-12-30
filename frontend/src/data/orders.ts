import { type Album, albums } from "@/data/albums";

export type OrderStatus = "Processing" | "On its way" | "Delivered" | "Cancelled";

export type Order = {
  /** Shown as "#SY-10482". */
  number: string;
  /** ISO 8601 date, like Supabase returns for a timestamp column. */
  placedAt: string;
  status: OrderStatus;
  /** What was charged: items, shipping and taxes. Prices can change later, so it's stored. */
  totalCents: number;
  items: { album: Album; quantity: number }[];
};

type OrderRow = Omit<Order, "items"> & {
  items: { albumId: string; quantity: number }[];
};

// Placeholder orders, taken from the Figma "My Orders" frame. Newest first.
// TODO: load these from Supabase (orders and order_item tables) once auth is set up.
const orderRows: OrderRow[] = [
  {
    number: "SY-10482",
    placedAt: "2026-12-17T18:00:00Z",
    status: "On its way",
    totalCents: 8271,
    items: [
      { albumId: "purple-light", quantity: 2 },
      { albumId: "the-burst", quantity: 1 },
      { albumId: "kick-it", quantity: 1 },
    ],
  },
  {
    number: "SY-10391",
    placedAt: "2026-11-28T18:00:00Z",
    status: "Delivered",
    totalCents: 3954,
    items: [{ albumId: "grown-up", quantity: 1 }],
  },
  {
    number: "SY-10257",
    placedAt: "2026-10-09T18:00:00Z",
    status: "Delivered",
    totalCents: 3413,
    items: [
      { albumId: "advent", quantity: 1 },
      { albumId: "horizon", quantity: 1 },
    ],
  },
  {
    number: "SY-10118",
    placedAt: "2026-08-22T18:00:00Z",
    status: "Cancelled",
    totalCents: 3738,
    items: [{ albumId: "purple-light", quantity: 1 }],
  },
  {
    number: "SY-09964",
    placedAt: "2026-06-03T18:00:00Z",
    status: "Delivered",
    totalCents: 4708,
    items: [
      { albumId: "the-burst", quantity: 1 },
      { albumId: "kick-it", quantity: 1 },
      { albumId: "horizon", quantity: 1 },
    ],
  },
];

export const orders: Order[] = orderRows.map((row) => ({
  ...row,
  items: row.items.flatMap(({ albumId, quantity }) => {
    const album = albums.find((a) => a.id === albumId);
    return album ? [{ album, quantity }] : [];
  }),
}));

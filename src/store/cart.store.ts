import { create } from "zustand";

export type CartItem = {
    id: string;
    name: string;
    price: number;
    qty: number;
    image?: string;
    variant?: string;
};

type CartState = {
    items: CartItem[];
    add: (item: Omit<CartItem, "qty">, qty?: number) => void;
    inc: (id: string) => void;
    dec: (id: string) => void;
    remove: (id: string) => void;
    clear: () => void;
    subtotal: () => number;
};

export const useCartStore = create<CartState>((set, get) => ({
    items: [],
    add: (item, qty = 1) =>
        set((s) => {
            const found = s.items.find((x) => x.id === item.id);
            if (found) {
                return { items: s.items.map((x) => (x.id === item.id ? { ...x, qty: x.qty + qty } : x)) };
            }
            return { items: [...s.items, { ...item, qty }] };
        }),
    inc: (id) => set((s) => ({ items: s.items.map((x) => (x.id === id ? { ...x, qty: x.qty + 1 } : x)) })),
    dec: (id) =>
        set((s) => ({
            items: s.items
                .map((x) => (x.id === id ? { ...x, qty: Math.max(1, x.qty - 1) } : x))
                .filter(Boolean),
        })),
    remove: (id) => set((s) => ({ items: s.items.filter((x) => x.id !== id) })),
    clear: () => set({ items: [] }),
    subtotal: () => get().items.reduce((acc, it) => acc + it.price * it.qty, 0),
}));

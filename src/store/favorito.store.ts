import { create } from "zustand";


interface IFavoriteStore {
    favorites: string[];
    addFavorite: (id: string) => void;
    removeFavorite: (id: string) => void;
}

export const useFavoriteStore = create<IFavoriteStore>((set) => ({
    favorites: [],
    addFavorite: (id: string) => set((state) => ({ favorites: [...state.favorites, id] })),
    removeFavorite: (id: string) => set((state) => ({ favorites: state.favorites.filter((x) => x !== id) })),
}))
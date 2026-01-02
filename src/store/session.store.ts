import { create } from "zustand";

type SessionState = {
    isAuthed: boolean;
    login: () => void;
    logout: () => void;
};

export const useSessionStore = create<SessionState>((set) => ({
    isAuthed: false,
    login: () => set({ isAuthed: true }),
    logout: () => set({ isAuthed: false }),
}));

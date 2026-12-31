import { create } from "zustand";
import type { Store, User } from "@/types/auth";

interface AuthState {
  user: User | null;
  selectedStore: Store | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  setUser: (user: User) => void;
  setSelectedStore: (store: Store) => void;
  clearUser: () => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  selectedStore: null,
  isAuthenticated: false,
  isLoading: true,

  setUser: (user) =>
    set({
      user,
      isAuthenticated: true,
      isLoading: false,
    }),

  setSelectedStore: (store) =>
    set({
      selectedStore: store,
    }),

  clearUser: () =>
    set({
      user: null,
      selectedStore: null,
      isAuthenticated: false,
      isLoading: false,
    }),

  setLoading: (loading) =>
    set({
      isLoading: loading,
    }),
}));
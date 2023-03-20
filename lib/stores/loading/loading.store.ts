import { create } from "zustand";
import { LoadingStore } from "./loading.type";

export const useLoadingStore = create<LoadingStore>(
  (set) => ({
    isLoading: false,
    turnOnLoading: () => set({ isLoading: true }),
    turnOffLoading: () => set({ isLoading: false })
  })
);
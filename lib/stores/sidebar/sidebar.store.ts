import { create } from "zustand";
import { persist } from "zustand/middleware";
import { SidebarState, SidebarStore } from "./sidebar.type";

export const useSidebarStore = create(
  persist<SidebarStore>(
    (set, get) => ({
      states: [],
      getState: (id: string): SidebarState | null => {
        return get().states.find((state) => state.id === id) ?? null;
      },
      addState: (state: SidebarState): void => {
        const states = [
          state,
          ...get()
            .states.filter((s) => s.id !== state.id)
            .map((s) => ({ id: s.id, state: (state.state ? false : s.state) }))
        ];

        set(() => ({ states }));
      },
      isOpen: (id: string): boolean => get().getState(id)?.state ?? false,
      _hasHydrated: false,
      setHasHydrated: (state: boolean) => set({ _hasHydrated: state })
    }),
    {
      name: "sidebar-states",
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      }
    }
  )
);
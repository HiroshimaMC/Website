export type SidebarState = {
  id: string;
  state: boolean;
};

export type SidebarStore = {
  states: SidebarState[];
  getState: (id: string) => SidebarState | null;
  addState: (state: SidebarState) => void;
  isOpen: (id: string) => boolean;
  _hasHydrated: boolean;
  setHasHydrated: (state: boolean) => void;
};
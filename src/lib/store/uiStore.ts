import { create } from 'zustand';

interface UiState {
  playerExpanded: boolean;
  openPlayer: () => void;
  closePlayer: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  playerExpanded: false,
  openPlayer: () => set({ playerExpanded: true }),
  closePlayer: () => set({ playerExpanded: false }),
}));

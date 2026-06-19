import { create } from 'zustand';

interface AppState {
  currentMerchantId: string;
  setCurrentMerchantId: (id: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentMerchantId: 'MERCHANT_123', // Hardcoded for demo purposes
  setCurrentMerchantId: (id) => set({ currentMerchantId: id }),
}));

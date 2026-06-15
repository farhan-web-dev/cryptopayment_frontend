import { create } from 'zustand';

interface InvoiceState {
  searchQuery: string;
  statusFilter: string;
  setSearchQuery: (query: string) => void;
  setStatusFilter: (status: string) => void;
}

export const useInvoiceStore = create<InvoiceState>((set) => ({
  searchQuery: '',
  statusFilter: 'ALL',
  setSearchQuery: (query) => set({ searchQuery: query }),
  setStatusFilter: (status) => set({ statusFilter: status }),
}));

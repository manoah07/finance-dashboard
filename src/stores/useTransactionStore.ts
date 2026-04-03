import { create } from 'zustand';
import type { Transaction, FilterState } from '../types';
import { mockTransactions } from '../data/mockData';

interface TransactionStore {
  transactions: Transaction[];
  filters: FilterState;
  setFilters: (filters: Partial<FilterState>) => void;
  resetFilters: () => void;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
}

const defaultFilters: FilterState = {
  search: '',
  type: 'all',
  category: 'all',
  dateFrom: '',
  dateTo: '',
  sortBy: 'date',
  sortOrder: 'desc',
};

const loadTransactions = (): Transaction[] => {
  try {
    const saved = localStorage.getItem('finance-transactions');
    if (saved) return JSON.parse(saved);
  } catch {
    /* ignore */
  }
  return mockTransactions;
};

const saveTransactions = (transactions: Transaction[]) => {
  try {
    localStorage.setItem('finance-transactions', JSON.stringify(transactions));
  } catch {
    /* ignore */
  }
};

export const useTransactionStore = create<TransactionStore>((set) => ({
  transactions: loadTransactions(),
  filters: defaultFilters,

  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),

  resetFilters: () => set({ filters: defaultFilters }),

  addTransaction: (transaction) =>
    set((state) => {
      const updated = [
        { ...transaction, id: Date.now().toString() },
        ...state.transactions,
      ];
      saveTransactions(updated);
      return { transactions: updated };
    }),

  updateTransaction: (id, updates) =>
    set((state) => {
      const updated = state.transactions.map((t) =>
        t.id === id ? { ...t, ...updates } : t
      );
      saveTransactions(updated);
      return { transactions: updated };
    }),

  deleteTransaction: (id) =>
    set((state) => {
      const updated = state.transactions.filter((t) => t.id !== id);
      saveTransactions(updated);
      return { transactions: updated };
    }),
}));
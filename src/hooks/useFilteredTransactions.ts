import { useMemo } from 'react';
import { useTransactionStore } from '../stores/useTransactionStore';
import type { Transaction } from '../types';

export const useFilteredTransactions = (): Transaction[] => {
  const { transactions, filters } = useTransactionStore();

  return useMemo(() => {
    let filtered = [...transactions];

    if (filters.search) {
      const query = filters.search.toLowerCase();
      filtered = filtered.filter(
        (t: Transaction) =>
          t.description.toLowerCase().includes(query) ||
          t.category.toLowerCase().includes(query)
      );
    }

    if (filters.type !== 'all') {
      filtered = filtered.filter((t: Transaction) => t.type === filters.type);
    }

    if (filters.category !== 'all') {
      filtered = filtered.filter((t: Transaction) => t.category === filters.category);
    }

    if (filters.dateFrom) {
      filtered = filtered.filter((t: Transaction) => t.date >= filters.dateFrom);
    }
    if (filters.dateTo) {
      filtered = filtered.filter((t: Transaction) => t.date <= filters.dateTo);
    }

    filtered.sort((a: Transaction, b: Transaction) => {
      let comparison = 0;
      if (filters.sortBy === 'date') {
        comparison = a.date.localeCompare(b.date);
      } else {
        comparison = a.amount - b.amount;
      }
      return filters.sortOrder === 'desc' ? -comparison : comparison;
    });

    return filtered;
  }, [transactions, filters]);
};
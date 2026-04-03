import { useMemo } from 'react';
import { useTransactionStore } from '../stores/useTransactionStore';
import type { Transaction } from '../types';
import {
  calculateTotalIncome,
  calculateTotalExpenses,
  calculateBalance,
  getMonthlyData,
  getCategorySpending,
  getHighestSpendingCategory,
  getLowestSpendingCategory,
  getSavingsRate,
  getAverageTransaction,
} from '../utils/calculations';

export const useInsights = () => {
  const { transactions } = useTransactionStore();

  return useMemo(() => ({
    totalIncome: calculateTotalIncome(transactions),
    totalExpenses: calculateTotalExpenses(transactions),
    balance: calculateBalance(transactions),
    monthlyData: getMonthlyData(transactions),
    categorySpending: getCategorySpending(transactions),
    highestCategory: getHighestSpendingCategory(transactions),
    lowestCategory: getLowestSpendingCategory(transactions),
    savingsRate: getSavingsRate(transactions),
    averageTransaction: getAverageTransaction(transactions),
    totalTransactions: transactions.length,
    incomeCount: transactions.filter((t: Transaction) => t.type === 'income').length,
    expenseCount: transactions.filter((t: Transaction) => t.type === 'expense').length,
  }), [transactions]);
};
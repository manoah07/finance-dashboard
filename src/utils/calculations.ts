import type { Transaction, MonthlyData, CategorySpending } from '../types';
import { CATEGORY_COLORS } from '../data/mockData';
import { format, parseISO } from 'date-fns';

export const calculateTotalIncome = (transactions: Transaction[]): number =>
  transactions.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);

export const calculateTotalExpenses = (transactions: Transaction[]): number =>
  transactions.filter((t) => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

export const calculateBalance = (transactions: Transaction[]): number =>
  calculateTotalIncome(transactions) - calculateTotalExpenses(transactions);

export const getMonthlyData = (transactions: Transaction[]): MonthlyData[] => {
  const monthMap = new Map<string, { income: number; expenses: number }>();

  transactions.forEach((t) => {
    const month = format(parseISO(t.date), 'yyyy-MM');
    const existing = monthMap.get(month) || { income: 0, expenses: 0 };
    if (t.type === 'income') existing.income += t.amount;
    else existing.expenses += t.amount;
    monthMap.set(month, existing);
  });

  return Array.from(monthMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, data]) => ({
      month: format(parseISO(`${month}-01`), 'MMM'),
      income: data.income,
      expenses: data.expenses,
      balance: data.income - data.expenses,
    }));
};

export const getCategorySpending = (transactions: Transaction[]): CategorySpending[] => {
  const categoryMap = new Map<string, number>();

  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      categoryMap.set(t.category, (categoryMap.get(t.category) || 0) + t.amount);
    });

  const totalExpenses = Array.from(categoryMap.values()).reduce((a, b) => a + b, 0);

  return Array.from(categoryMap.entries())
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0,
      color: CATEGORY_COLORS[category] || '#94a3b8',
    }))
    .sort((a, b) => b.amount - a.amount);
};

export const getHighestSpendingCategory = (transactions: Transaction[]): CategorySpending | null => {
  const spending = getCategorySpending(transactions);
  return spending.length > 0 ? spending[0] : null;
};

export const getLowestSpendingCategory = (transactions: Transaction[]): CategorySpending | null => {
  const spending = getCategorySpending(transactions);
  return spending.length > 0 ? spending[spending.length - 1] : null;
};

export const getAverageTransaction = (transactions: Transaction[]): number => {
  if (transactions.length === 0) return 0;
  const total = transactions.reduce((sum, t) => sum + t.amount, 0);
  return total / transactions.length;
};

export const getSavingsRate = (transactions: Transaction[]): number => {
  const income = calculateTotalIncome(transactions);
  const expenses = calculateTotalExpenses(transactions);
  if (income === 0) return 0;
  return ((income - expenses) / income) * 100;
};
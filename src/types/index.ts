export type TransactionType = 'income' | 'expense';

export type Category =
  | 'Salary'
  | 'Freelance'
  | 'Investment'
  | 'Food'
  | 'Transport'
  | 'Shopping'
  | 'Entertainment'
  | 'Bills'
  | 'Health'
  | 'Education'
  | 'Other';

export const CATEGORIES: Category[] = [
  'Salary','Freelance','Investment','Food','Transport',
  'Shopping','Entertainment','Bills','Health','Education','Other',
];

export const EXPENSE_CATEGORIES: Category[] = [
  'Food','Transport','Shopping','Entertainment','Bills','Health','Education','Other',
];

export const INCOME_CATEGORIES: Category[] = [
  'Salary','Freelance','Investment','Other',
];

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: Category;
}

export type Role = 'admin' | 'viewer';

export interface FilterState {
  search: string;
  type: TransactionType | 'all';
  category: Category | 'all';
  dateFrom: string;
  dateTo: string;
  sortBy: 'date' | 'amount';
  sortOrder: 'asc' | 'desc';
}

export interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
  balance: number;
}

export interface CategorySpending {
  category: string;
  amount: number;
  percentage: number;
  color: string;
}

export type ActivePage = 'dashboard' | 'transactions' | 'insights';
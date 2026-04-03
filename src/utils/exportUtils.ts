import type { Transaction } from '../types';
import { formatDate } from './formatters';

export const exportToCSV = (transactions: Transaction[], filename: string = 'transactions') => {
  const headers = ['Date', 'Description', 'Amount', 'Type', 'Category'];
  const rows = transactions.map((t) => [
    formatDate(t.date),
    t.description,
    t.amount.toString(),
    t.type,
    t.category,
  ]);

  const csvContent = [headers, ...rows].map((row) => row.join(',')).join('\n');
  downloadFile(csvContent, `${filename}.csv`, 'text/csv');
};

export const exportToJSON = (transactions: Transaction[], filename: string = 'transactions') => {
  const jsonContent = JSON.stringify(transactions, null, 2);
  downloadFile(jsonContent, `${filename}.json`, 'application/json');
};

const downloadFile = (content: string, filename: string, mimeType: string) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
import React from 'react';
import { ArrowUpRight, ArrowDownRight, Pencil, Trash2 } from 'lucide-react';
import type { Transaction } from '../../types';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { CATEGORY_COLORS } from '../../data/mockData';
import Badge from '../ui/Badge';

interface TransactionRowProps {
  transaction: Transaction;
  isAdmin: boolean;
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
}

const TransactionRow: React.FC<TransactionRowProps> = ({ transaction, isAdmin, onEdit, onDelete }) => {
  const t = transaction;

  return (
    <div className="flex items-center gap-3 p-3 sm:p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: `${CATEGORY_COLORS[t.category]}15` }}
      >
        {t.type === 'income' ? (
          <ArrowUpRight size={18} style={{ color: CATEGORY_COLORS[t.category] }} />
        ) : (
          <ArrowDownRight size={18} style={{ color: CATEGORY_COLORS[t.category] }} />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{t.description}</p>
        <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-0.5">{formatDate(t.date)}</p>
      </div>

      <Badge variant="neutral" className="hidden sm:inline-flex">
        {t.category}
      </Badge>

      <Badge variant={t.type}>
        {t.type === 'income' ? 'Income' : 'Expense'}
      </Badge>

      <span className={`text-sm font-semibold min-w-[80px] text-right ${
        t.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'
      }`}>
        {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
      </span>

      {isAdmin && (
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(t)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
            title="Edit"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={() => onDelete(t.id)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            title="Delete"
          >
            <Trash2 size={14} />
          </button>
        </div>
      )}
    </div>
  );
};

export default TransactionRow;
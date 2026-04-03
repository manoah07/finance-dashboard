import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import Card from '../ui/Card';
import { useTransactionStore } from '../../stores/useTransactionStore';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { CATEGORY_COLORS } from '../../data/mockData';
import EmptyState from '../ui/EmptyState';

interface RecentTransactionsProps {
  onViewAll: () => void;
}

const RecentTransactions: React.FC<RecentTransactionsProps> = ({ onViewAll }) => {
  const { transactions } = useTransactionStore();
  const recent = [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Recent Transactions</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Latest 5 entries</p>
        </div>
        <button
          onClick={onViewAll}
          className="text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 transition-colors"
        >
          View All →
        </button>
      </div>

      {recent.length === 0 ? (
        <EmptyState title="No transactions" message="Start adding transactions to see them here." />
      ) : (
        <div className="space-y-3">
          {recent.map((t) => (
            <div
              key={t.id}
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
            >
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
                <p className="text-[11px] text-gray-400 dark:text-gray-500">{formatDate(t.date)} · {t.category}</p>
              </div>
              <span className={`text-sm font-semibold flex-shrink-0 ${
                t.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'
              }`}>
                {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
              </span>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

export default RecentTransactions;
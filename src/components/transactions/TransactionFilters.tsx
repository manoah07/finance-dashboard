import React from 'react';
import { Search, SlidersHorizontal, RotateCcw, Download } from 'lucide-react';
import { useTransactionStore } from '../../stores/useTransactionStore';
import { CATEGORIES } from '../../types';
import type { TransactionType, Category } from '../../types';
import Button from '../ui/Button';
import { useFilteredTransactions } from '../../hooks/useFilteredTransactions';
import { exportToCSV, exportToJSON } from '../../utils/exportUtils';

const TransactionFilters: React.FC = () => {
  const { filters, setFilters, resetFilters } = useTransactionStore();
  const filtered = useFilteredTransactions();
  const [showAdvanced, setShowAdvanced] = React.useState(false);
  const [showExportMenu, setShowExportMenu] = React.useState(false);

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Search transactions..."
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value })}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all"
          />
        </div>

        <select
          value={filters.type}
          onChange={(e) => setFilters({ type: e.target.value as TransactionType | 'all' })}
          className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          value={filters.category}
          onChange={(e) => setFilters({ category: e.target.value as Category | 'all' })}
          className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <div className="flex gap-2">
          <Button variant="ghost" size="md" onClick={() => setShowAdvanced(!showAdvanced)}>
            <SlidersHorizontal size={16} />
            <span className="hidden sm:inline">Filters</span>
          </Button>
          <Button variant="ghost" size="md" onClick={resetFilters}>
            <RotateCcw size={16} />
          </Button>
          <div className="relative">
            <Button variant="secondary" size="md" onClick={() => setShowExportMenu(!showExportMenu)}>
              <Download size={16} />
              <span className="hidden sm:inline">Export</span>
            </Button>
            {showExportMenu && (
              <div className="absolute right-0 top-full mt-1 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-20 min-w-[120px]">
                <button
                  onClick={() => { exportToCSV(filtered); setShowExportMenu(false); }}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Export CSV
                </button>
                <button
                  onClick={() => { exportToJSON(filtered); setShowExportMenu(false); }}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Export JSON
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {showAdvanced && (
        <div className="flex flex-col sm:flex-row gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-700">
          <div className="flex-1">
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 block">From Date</label>
            <input
              type="date"
              value={filters.dateFrom}
              onChange={(e) => setFilters({ dateFrom: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            />
          </div>
          <div className="flex-1">
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 block">To Date</label>
            <input
              type="date"
              value={filters.dateTo}
              onChange={(e) => setFilters({ dateTo: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            />
          </div>
          <div className="flex-1">
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 block">Sort By</label>
            <select
              value={filters.sortBy}
              onChange={(e) => setFilters({ sortBy: e.target.value as 'date' | 'amount' })}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            >
              <option value="date">Date</option>
              <option value="amount">Amount</option>
            </select>
          </div>
          <div className="flex-1">
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 block">Order</label>
            <select
              value={filters.sortOrder}
              onChange={(e) => setFilters({ sortOrder: e.target.value as 'asc' | 'desc' })}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            >
              <option value="desc">Newest First</option>
              <option value="asc">Oldest First</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionFilters;
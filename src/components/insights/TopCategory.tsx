import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import Card from '../ui/Card';
import { useInsights } from '../../hooks/useInsights';
import { formatCurrency, formatPercentage } from '../../utils/formatters';
import { CATEGORY_COLORS } from '../../data/mockData';

const TopCategory: React.FC = () => {
  const { highestCategory, lowestCategory, totalExpenses } = useInsights();

  if (!highestCategory) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Card className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-red-50 dark:bg-red-900/20 flex items-center justify-center">
            <TrendingUp size={16} className="text-red-500" />
          </div>
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Highest Spending</span>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: CATEGORY_COLORS[highestCategory.category] }} />
          <span className="text-base font-bold text-gray-900 dark:text-white">{highestCategory.category}</span>
        </div>
        <p className="text-xl font-bold text-red-600 dark:text-red-400">{formatCurrency(highestCategory.amount)}</p>
        <div className="mt-3 w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
          <div
            className="h-2 rounded-full transition-all duration-500"
            style={{
              width: `${highestCategory.percentage}%`,
              backgroundColor: CATEGORY_COLORS[highestCategory.category],
            }}
          />
        </div>
        <p className="text-[11px] text-gray-400 mt-1.5">
          {formatPercentage(highestCategory.percentage)} of total expenses ({formatCurrency(totalExpenses)})
        </p>
      </Card>

      {lowestCategory && lowestCategory.category !== highestCategory.category && (
        <Card className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center">
              <TrendingDown size={16} className="text-emerald-500" />
            </div>
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Lowest Spending</span>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: CATEGORY_COLORS[lowestCategory.category] }} />
            <span className="text-base font-bold text-gray-900 dark:text-white">{lowestCategory.category}</span>
          </div>
          <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400">{formatCurrency(lowestCategory.amount)}</p>
          <div className="mt-3 w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
            <div
              className="h-2 rounded-full transition-all duration-500"
              style={{
                width: `${lowestCategory.percentage}%`,
                backgroundColor: CATEGORY_COLORS[lowestCategory.category],
              }}
            />
          </div>
          <p className="text-[11px] text-gray-400 mt-1.5">
            {formatPercentage(lowestCategory.percentage)} of total expenses
          </p>
        </Card>
      )}
    </div>
  );
};

export default TopCategory;
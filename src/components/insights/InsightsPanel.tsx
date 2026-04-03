import React from 'react';
import { IndianRupee, ArrowUpDown, PiggyBank, Receipt, TrendingUp, TrendingDown } from 'lucide-react';
import Card from '../ui/Card';
import TopCategory from './TopCategory';
import MonthlyComparison from './MonthlyComparison';
import { useInsights } from '../../hooks/useInsights';
import { formatCurrency, formatPercentage } from '../../utils/formatters';

const InsightsPanel: React.FC = () => {
  const {
    totalIncome, totalExpenses, balance, savingsRate,
    averageTransaction, totalTransactions, incomeCount, expenseCount,
    monthlyData,
  } = useInsights();

  const currentMonth = monthlyData.length > 0 ? monthlyData[monthlyData.length - 1] : null;
  const previousMonth = monthlyData.length > 1 ? monthlyData[monthlyData.length - 2] : null;
  const expenseChange = currentMonth && previousMonth && previousMonth.expenses > 0
    ? ((currentMonth.expenses - previousMonth.expenses) / previousMonth.expenses) * 100
    : 0;

  const statCards = [
    {
      label: 'Avg Transaction',
      value: formatCurrency(averageTransaction),
      icon: <IndianRupee size={16} />,
      color: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-blue-50 dark:bg-blue-900/20',
    },
    {
      label: 'Total Transactions',
      value: totalTransactions.toString(),
      icon: <Receipt size={16} />,
      color: 'text-purple-600 dark:text-purple-400',
      bg: 'bg-purple-50 dark:bg-purple-900/20',
      sub: `${incomeCount} income · ${expenseCount} expense`,
    },
    {
      label: 'Savings Rate',
      value: formatPercentage(savingsRate),
      icon: <PiggyBank size={16} />,
      color: savingsRate >= 20 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400',
      bg: savingsRate >= 20 ? 'bg-emerald-50 dark:bg-emerald-900/20' : 'bg-amber-50 dark:bg-amber-900/20',
      sub: savingsRate >= 30 ? 'Excellent!' : savingsRate >= 20 ? 'Good progress' : 'Try to save more',
    },
    {
      label: 'Monthly Expense Trend',
      value: expenseChange === 0 ? 'N/A' : `${expenseChange > 0 ? '+' : ''}${expenseChange.toFixed(1)}%`,
      icon: expenseChange > 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />,
      color: expenseChange > 0 ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400',
      bg: expenseChange > 0 ? 'bg-red-50 dark:bg-red-900/20' : 'bg-emerald-50 dark:bg-emerald-900/20',
      sub: expenseChange > 0 ? 'Spending increased' : 'Spending decreased',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1">Key Metrics</h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">Quick observations from your financial data</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((card) => (
            <Card key={card.label} className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-7 h-7 rounded-lg ${card.bg} ${card.color} flex items-center justify-center`}>
                  {card.icon}
                </div>
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{card.label}</span>
              </div>
              <p className={`text-lg font-bold ${card.color}`}>{card.value}</p>
              {card.sub && <p className="text-[11px] text-gray-400 mt-0.5">{card.sub}</p>}
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1">Spending Analysis</h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">Where your money goes</p>
        <TopCategory />
      </div>

      <div>
        <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1">Monthly Trends</h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">How your income and expenses compare each month</p>
        <MonthlyComparison />
      </div>

      <Card className="p-5 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2 mb-3">
          <ArrowUpDown size={18} className="text-gray-500" />
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Financial Summary</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Total Earned</p>
            <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{formatCurrency(totalIncome)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Total Spent</p>
            <p className="text-lg font-bold text-red-500 dark:text-red-400">{formatCurrency(totalExpenses)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Net Savings</p>
            <p className={`text-lg font-bold ${balance >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500'}`}>
              {formatCurrency(balance)}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default InsightsPanel;
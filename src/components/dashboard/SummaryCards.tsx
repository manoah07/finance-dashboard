import React from 'react';
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';
import Card from '../ui/Card';
import { useInsights } from '../../hooks/useInsights';
import { formatCurrency } from '../../utils/formatters';

const SummaryCards: React.FC = () => {
  const { balance, totalIncome, totalExpenses, savingsRate } = useInsights();

  const cards = [
    {
      title: 'Total Balance',
      value: formatCurrency(balance),
      icon: <Wallet size={22} />,
      change: balance >= 0 ? 'Positive' : 'Negative',
      bgGradient: 'from-emerald-500 to-teal-600',
      shadowColor: 'shadow-emerald-500/20',
      isMain: true,
    },
    {
      title: 'Total Income',
      value: formatCurrency(totalIncome),
      icon: <TrendingUp size={20} />,
      subtitle: 'All earnings',
      color: 'text-emerald-600 dark:text-emerald-400',
      bgIcon: 'bg-emerald-50 dark:bg-emerald-900/30',
    },
    {
      title: 'Total Expenses',
      value: formatCurrency(totalExpenses),
      icon: <TrendingDown size={20} />,
      subtitle: 'All spending',
      color: 'text-red-600 dark:text-red-400',
      bgIcon: 'bg-red-50 dark:bg-red-900/30',
    },
    {
      title: 'Savings Rate',
      value: `${savingsRate.toFixed(1)}%`,
      icon: <PiggyBank size={20} />,
      subtitle: savingsRate >= 20 ? 'Great progress!' : 'Room to improve',
      color: 'text-violet-600 dark:text-violet-400',
      bgIcon: 'bg-violet-50 dark:bg-violet-900/30',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) =>
        card.isMain ? (
          <Card key={card.title} className="sm:col-span-2 lg:col-span-1 overflow-hidden">
            <div className={`bg-gradient-to-br ${card.bgGradient} p-5 text-white rounded-2xl shadow-lg ${card.shadowColor}`}>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-white/80">{card.title}</span>
                <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                  {card.icon}
                </div>
              </div>
              <p className="text-2xl font-bold tracking-tight">{card.value}</p>
              <p className="text-xs text-white/60 mt-1">{card.change} balance</p>
            </div>
          </Card>
        ) : (
          <Card key={card.title} className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{card.title}</span>
              <div className={`w-9 h-9 rounded-xl ${card.bgIcon} flex items-center justify-center ${card.color}`}>
                {card.icon}
              </div>
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">{card.value}</p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{card.subtitle}</p>
          </Card>
        )
      )}
    </div>
  );
};

export default SummaryCards;
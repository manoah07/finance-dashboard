import React, { useState } from 'react';
import Layout from './components/layout/Layout';
import SummaryCards from './components/dashboard/SummaryCards';
import BalanceTrendChart from './components/dashboard/BalanceTrendChart';
import SpendingBreakdownChart from './components/dashboard/SpendingBreakdownChart';
import RecentTransactions from './components/dashboard/RecentTransactions';
import TransactionList from './components/transactions/TransactionList';
import InsightsPanel from './components/insights/InsightsPanel';
import type { ActivePage } from './types';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<ActivePage>('dashboard');

  return (
    <Layout activePage={activePage} setActivePage={setActivePage}>
      {activePage === 'dashboard' && (
        <div className="space-y-6 animate-fade-in">
          <SummaryCards />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <BalanceTrendChart />
            <SpendingBreakdownChart />
          </div>
          <RecentTransactions onViewAll={() => setActivePage('transactions')} />
        </div>
      )}

      {activePage === 'transactions' && (
        <div className="animate-fade-in">
          <TransactionList />
        </div>
      )}

      {activePage === 'insights' && (
        <div className="animate-fade-in">
          <InsightsPanel />
        </div>
      )}
    </Layout>
  );
};

export default App;
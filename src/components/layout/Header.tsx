import React from 'react';
import { Moon, Sun, Menu, Shield, Eye } from 'lucide-react';
import { useRoleStore } from '../../stores/useRoleStore';
import { useThemeStore } from '../../stores/useThemeStore';
import type { ActivePage } from '../../types';

interface HeaderProps {
  activePage: ActivePage;
  onMenuClick: () => void;
}

const pageTitles: Record<ActivePage, string> = {
  dashboard: 'Dashboard',
  transactions: 'Transactions',
  insights: 'Insights',
};

const Header: React.FC<HeaderProps> = ({ activePage, onMenuClick }) => {
  const { role, setRole } = useRoleStore();
  const { isDark, toggleTheme } = useThemeStore();

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between px-4 sm:px-6 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-xl text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <Menu size={20} />
          </button>
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              {pageTitles[activePage]}
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block">
              {activePage === 'dashboard' && 'Your financial overview at a glance'}
              {activePage === 'transactions' && 'View and manage all transactions'}
              {activePage === 'insights' && 'Understand your spending patterns'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
            <button
              onClick={() => setRole('admin')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                role === 'admin'
                  ? 'bg-white dark:bg-gray-700 text-emerald-700 dark:text-emerald-400 shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'
              }`}
            >
              <Shield size={14} />
              <span className="hidden sm:inline">Admin</span>
            </button>
            <button
              onClick={() => setRole('viewer')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                role === 'viewer'
                  ? 'bg-white dark:bg-gray-700 text-blue-700 dark:text-blue-400 shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'
              }`}
            >
              <Eye size={14} />
              <span className="hidden sm:inline">Viewer</span>
            </button>
          </div>

          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-200"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
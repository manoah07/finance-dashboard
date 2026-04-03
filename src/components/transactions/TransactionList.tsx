import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import EmptyState from '../ui/EmptyState';
import TransactionFilters from './TransactionFilters';
import TransactionRow from './TransactionRow';
import AddTransactionModal from './AddTransactionModal';
import { useFilteredTransactions } from '../../hooks/useFilteredTransactions';
import { useTransactionStore } from '../../stores/useTransactionStore';
import { useRoleStore } from '../../stores/useRoleStore';
import type { Transaction } from '../../types';

const TransactionList: React.FC = () => {
  const role = useRoleStore((s: { role: string }) => s.role);
  const isAdmin = role === 'admin';
  const filteredTransactions = useFilteredTransactions();
  const { addTransaction, updateTransaction, deleteTransaction } = useTransactionStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this transaction?')) {
      deleteTransaction(id);
    }
  };

  const handleSubmit = (data: Omit<Transaction, 'id'>) => {
    if (editingTransaction) {
      updateTransaction(editingTransaction.id, data);
    } else {
      addTransaction(data);
    }
    setEditingTransaction(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTransaction(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">All Transactions</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? 's' : ''} found
          </p>
        </div>
        {isAdmin && (
          <Button onClick={() => setIsModalOpen(true)}>
            <Plus size={16} />
            Add Transaction
          </Button>
        )}
      </div>

      <TransactionFilters />

      <Card className="divide-y divide-gray-100 dark:divide-gray-800 overflow-hidden">
        {filteredTransactions.length === 0 ? (
          <EmptyState
            title="No transactions found"
            message="Try adjusting your filters or add a new transaction."
          />
        ) : (
          filteredTransactions.map((t: Transaction) => (
            <TransactionRow
              key={t.id}
              transaction={t}
              isAdmin={isAdmin}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))
        )}
      </Card>

      {!isAdmin && (
        <div className="text-center py-3 px-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
          <p className="text-xs text-blue-600 dark:text-blue-400">
            You are viewing as <strong>Viewer</strong>. Switch to Admin role to add or edit transactions.
          </p>
        </div>
      )}

      <AddTransactionModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        editTransaction={editingTransaction}
      />
    </div>
  );
};

export default TransactionList;
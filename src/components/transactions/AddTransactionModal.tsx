import React, { useState } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import type { Transaction, TransactionType, Category } from '../../types';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../../types';

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (transaction: Omit<Transaction, 'id'>) => void;
  editTransaction?: Transaction | null;
}

const getInitialState = (editTransaction?: Transaction | null) => ({
  type: editTransaction?.type ?? 'expense' as TransactionType,
  description: editTransaction?.description ?? '',
  amount: editTransaction?.amount?.toString() ?? '',
  category: editTransaction?.category ?? 'Food' as Category,
  date: editTransaction?.date ?? new Date().toISOString().split('T')[0],
});

const AddTransactionModal: React.FC<AddTransactionModalProps> = ({
  isOpen, onClose, onSubmit, editTransaction,
}) => {
  const initial = getInitialState(editTransaction);
  const [type, setType] = useState<TransactionType>(initial.type);
  const [description, setDescription] = useState(initial.description);
  const [amount, setAmount] = useState(initial.amount);
  const [category, setCategory] = useState<Category>(initial.category);
  const [date, setDate] = useState(initial.date);

  // Reset form when modal opens/closes or edit target changes
  const resetKey = `${isOpen}-${editTransaction?.id ?? 'new'}`;
  const [lastResetKey, setLastResetKey] = useState(resetKey);
  if (resetKey !== lastResetKey) {
    setLastResetKey(resetKey);
    const fresh = getInitialState(editTransaction);
    setType(fresh.type);
    setDescription(fresh.description);
    setAmount(fresh.amount);
    setCategory(fresh.category);
    setDate(fresh.date);
  }

  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleSubmit = () => {
    if (!description.trim() || !amount || parseFloat(amount) <= 0) return;
    onSubmit({
      type,
      description: description.trim(),
      amount: parseFloat(amount),
      category,
      date,
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={editTransaction ? 'Edit Transaction' : 'Add Transaction'}>
      <div className="space-y-4">
        <div>
          <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5 block">Type</label>
          <div className="flex gap-2">
            <button
              onClick={() => { setType('expense'); setCategory('Food'); }}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
                type === 'expense'
                  ? 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 ring-1 ring-red-200 dark:ring-red-800'
                  : 'bg-gray-50 dark:bg-gray-700 text-gray-500'
              }`}
            >
              Expense
            </button>
            <button
              onClick={() => { setType('income'); setCategory('Salary'); }}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
                type === 'income'
                  ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 ring-1 ring-emerald-200 dark:ring-emerald-800'
                  : 'bg-gray-50 dark:bg-gray-700 text-gray-500'
              }`}
            >
              Income
            </button>
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5 block">Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g., Grocery shopping"
            className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5 block">Amount (₹)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            min="0"
            className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5 block">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5 block">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
          />
        </div>

        <div className="flex gap-3 pt-2">
          <Button variant="secondary" onClick={onClose} className="flex-1">Cancel</Button>
          <Button
            variant="primary"
            onClick={handleSubmit}
            disabled={!description.trim() || !amount || parseFloat(amount) <= 0}
            className="flex-1"
          >
            {editTransaction ? 'Save Changes' : 'Add Transaction'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default AddTransactionModal;
'use client'

import { useState } from 'react'
import { Expense } from '@/types'

interface ExpenseListProps {
  expenses: Expense[]
  onDelete: (id: string) => void
  onEdit: (expense: Expense) => void
}

const CATEGORY_EMOJI: { [key: string]: string } = {
  'Food': '🍔',
  'Transportation': '🚗',
  'Entertainment': '🎬',
  'Utilities': '💡',
  'Healthcare': '🏥',
  'Shopping': '🛍️',
  'Education': '📚',
  'Other': '📌'
}

export default function ExpenseList({ expenses, onDelete, onEdit }: ExpenseListProps) {
  const [sortBy, setSortBy] = useState<'date' | 'amount' | 'category'>('date')
  const [filterCategory, setFilterCategory] = useState<string>('All')

  const categories = ['All', ...new Set(expenses.map(e => e.category))]

  const filteredExpenses = filterCategory === 'All' 
    ? expenses 
    : expenses.filter(e => e.category === filterCategory)

  const sortedExpenses = [...filteredExpenses].sort((a, b) => {
    switch (sortBy) {
      case 'amount':
        return b.amount - a.amount
      case 'category':
        return a.category.localeCompare(b.category)
      case 'date':
      default:
        return new Date(b.date).getTime() - new Date(a.date).getTime()
    }
  })

  const totalAmount = sortedExpenses.reduce((sum, e) => sum + e.amount, 0)

  if (expenses.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">📭</div>
        <p className="text-slate-400 text-lg">No expenses yet. Add one to get started!</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Filters and Sort */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-700 rounded-lg p-4 border border-slate-600">
        <div>
          <label className="block text-slate-300 font-semibold mb-2">Sort by:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="input-field"
          >
            <option value="date">Most Recent</option>
            <option value="amount">Highest Amount</option>
            <option value="category">Category</option>
          </select>
        </div>

        <div>
          <label className="block text-slate-300 font-semibold mb-2">Filter by category:</label>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="input-field"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="flex items-end">
          <div className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg p-4 text-center">
            <p className="text-slate-200 text-sm">Total</p>
            <p className="text-2xl font-bold text-white">₹{totalAmount.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Expenses Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-700 border-b-2 border-slate-600">
              <th className="px-4 py-3 text-left text-slate-200 font-semibold">Date</th>
              <th className="px-4 py-3 text-left text-slate-200 font-semibold">Category</th>
              <th className="px-4 py-3 text-left text-slate-200 font-semibold">Description</th>
              <th className="px-4 py-3 text-left text-slate-200 font-semibold">Account Type</th>
              <th className="px-4 py-3 text-right text-slate-200 font-semibold">Amount</th>
              <th className="px-4 py-3 text-center text-slate-200 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedExpenses.map((expense) => (
              <tr 
                key={expense.id} 
                className="border-b border-slate-700 hover:bg-slate-700/50 transition-colors"
              >
                <td className="px-4 py-4 text-slate-300">
                  {new Date(expense.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </td>
                <td className="px-4 py-4">
                  <span className="inline-flex items-center gap-2 bg-slate-700 px-3 py-1 rounded-full">
                    <span>{CATEGORY_EMOJI[expense.category] || '📌'}</span>
                    <span className="text-slate-200 font-semibold">{expense.category}</span>
                  </span>
                </td>
                <td className="px-4 py-4 text-slate-300">
                  {expense.description || <span className="text-slate-500 italic">No description</span>}
                </td>
                <td className="px-4 py-4 text-slate-300">
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold ${
                    expense.accountType === 'Cash' ? 'bg-amber-600/30 text-amber-300' : 'bg-blue-600/30 text-blue-300'
                  }`}>
                    {expense.accountType === 'Cash' ? '💵' : '🏦'} {expense.accountType}
                  </span>
                </td>
                <td className="px-4 py-4 text-right">
                  <span className="font-bold text-cyan-400 text-lg">
                    ₹{expense.amount.toFixed(2)}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <div className="flex gap-2 justify-center">
                    <button
                      onClick={() => onEdit(expense)}
                      className="bg-amber-600 hover:bg-amber-700 text-white px-3 py-1 rounded-lg transition-all shadow-md hover:shadow-lg text-sm font-semibold"
                      title="Edit expense"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => onDelete(expense.id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg transition-all shadow-md hover:shadow-lg text-sm font-semibold"
                      title="Delete expense"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
          <p className="text-slate-400 text-sm">Total Expenses</p>
          <p className="text-3xl font-bold text-cyan-400">{sortedExpenses.length}</p>
        </div>
        <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
          <p className="text-slate-400 text-sm">Average Amount</p>
          <p className="text-3xl font-bold text-blue-400">
            ₹{(totalAmount / sortedExpenses.length).toFixed(2)}
          </p>
        </div>
        <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
          <p className="text-slate-400 text-sm">Highest Expense</p>
          <p className="text-3xl font-bold text-amber-400">
            ₹{Math.max(...sortedExpenses.map(e => e.amount)).toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  )
}

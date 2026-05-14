'use client'

import { useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { Expense } from '@/types'

interface ExpenseFormProps {
  onAddExpense: (expense: Expense) => void
  editingExpense?: Expense | null
  onCancelEdit?: () => void
  customCategories?: string[]
  onAddCustomCategory?: (category: string) => void
}

const DEFAULT_CATEGORIES = [
  'Food',
  'Transportation',
  'Entertainment',
  'Utilities',
  'Healthcare',
  'Shopping',
  'Education',
  'Other'
]

export default function ExpenseForm({ 
  onAddExpense, 
  editingExpense, 
  onCancelEdit,
  customCategories = [],
  onAddCustomCategory
}: ExpenseFormProps) {
  const CATEGORIES = [...DEFAULT_CATEGORIES, ...customCategories]
  
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState(DEFAULT_CATEGORIES[0])
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [description, setDescription] = useState('')
  const [accountType, setAccountType] = useState<'Cash' | 'Account'>('Cash')
  const [customCategoryInput, setCustomCategoryInput] = useState('')
  const [showCustomInput, setShowCustomInput] = useState(false)

  // Load editing expense data when editingExpense changes
  useEffect(() => {
    if (editingExpense) {
      setAmount(editingExpense.amount.toString())
      setCategory(editingExpense.category)
      setDate(editingExpense.date)
      setDescription(editingExpense.description)
      setAccountType(editingExpense.accountType)
      setCustomCategoryInput(editingExpense.customCategory || '')
      setShowCustomInput(editingExpense.category === 'Other' && !!editingExpense.customCategory)
    } else {
      resetForm()
    }
  }, [editingExpense])

  const resetForm = () => {
    setAmount('')
    setCategory(DEFAULT_CATEGORIES[0])
    setDate(new Date().toISOString().split('T')[0])
    setDescription('')
    setAccountType('Cash')
    setCustomCategoryInput('')
    setShowCustomInput(false)
  }

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value
    setCategory(value)
    setShowCustomInput(value === 'Other')
  }

  const handleAddCustomCategory = () => {
    if (customCategoryInput.trim()) {
      const categoryToAdd = customCategoryInput.trim()
      onAddCustomCategory?.(categoryToAdd)
      setCategory(categoryToAdd)
      setCustomCategoryInput('')
      setShowCustomInput(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!amount || !category || !date) {
      alert('Please fill in all required fields')
      return
    }

    if (category === 'Other' && !customCategoryInput.trim()) {
      alert('Please enter custom category details')
      return
    }

    const expense: Expense = {
      id: editingExpense?.id || uuidv4(),
      amount: parseFloat(amount),
      category: category === 'Other' ? customCategoryInput.trim() : category,
      date,
      description,
      accountType,
      customCategory: category === 'Other' ? customCategoryInput.trim() : undefined,
    }

    onAddExpense(expense)
    resetForm()
  }

  const handleCancel = () => {
    resetForm()
    onCancelEdit?.()
  }

  return (
    <div className="bg-slate-800 rounded-xl shadow-2xl p-8 mb-8 border border-slate-700 hover:border-cyan-500/30 transition-all">
      <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
        {editingExpense ? '✏️ Edit Expense' : '➕ Add New Expense'}
      </h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Amount */}
        <div>
          <label className="block text-slate-300 font-semibold mb-2">
            Amount (₹) *
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="input-field"
            placeholder="0.00"
            required
          />
        </div>

        {/* Account Type */}
        <div>
          <label className="block text-slate-300 font-semibold mb-2">
            Account Type *
          </label>
          <select
            value={accountType}
            onChange={(e) => setAccountType(e.target.value as 'Cash' | 'Account')}
            className="input-field"
            required
          >
            <option value="Cash">💵 Cash</option>
            <option value="Account">🏦 Account</option>
          </select>
        </div>

        {/* Category */}
        <div>
          <label className="block text-slate-300 font-semibold mb-2">
            Category *
          </label>
          <select
            value={category}
            onChange={handleCategoryChange}
            className="input-field"
            required
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Custom Category Input */}
        {showCustomInput && (
          <div>
            <label className="block text-slate-300 font-semibold mb-2">
              Other Category Details *
            </label>
            <input
              type="text"
              value={customCategoryInput}
              onChange={(e) => setCustomCategoryInput(e.target.value)}
              className="input-field"
              placeholder="Enter custom category..."
              required
            />
          </div>
        )}

        {/* Date */}
        <div>
          <label className="block text-slate-300 font-semibold mb-2">
            Date *
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="input-field"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-slate-300 font-semibold mb-2">
            Description
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="input-field"
            placeholder="Add optional notes..."
          />
        </div>

        {/* Buttons */}
        <div className="md:col-span-2 flex gap-4">
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold py-3 rounded-lg hover:from-cyan-500 hover:to-blue-500 transition-all duration-300 shadow-lg hover:shadow-cyan-500/50"
          >
            {editingExpense ? '💾 Update Expense' : '💾 Add Expense'}
          </button>
          {editingExpense && (
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 bg-slate-700 text-slate-200 font-bold py-3 rounded-lg hover:bg-slate-600 transition-all duration-300"
            >
              ❌ Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

'use client'

import { useState, useEffect } from 'react'
import ExpenseForm from '@/components/ExpenseForm'
import ChartsTab from '@/components/ChartsTab'
import ReportsTab from '@/components/ReportsTab'
import ExpenseList from '@/components/ExpenseList'
import { Expense } from '@/types'

const STORAGE_KEY = 'bucks2bar_expenses'
const CUSTOM_CATEGORIES_KEY = 'bucks2bar_custom_categories'

export default function Home() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [customCategories, setCustomCategories] = useState<string[]>([])
  const [activeTab, setActiveTab] = useState<'list' | 'charts' | 'reports'>('list')
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null)

  // Load expenses and custom categories from localStorage on mount
  useEffect(() => {
    const storedExpenses = localStorage.getItem(STORAGE_KEY)
    if (storedExpenses) {
      try {
        setExpenses(JSON.parse(storedExpenses))
      } catch (error) {
        console.error('Failed to load expenses:', error)
      }
    }

    const storedCategories = localStorage.getItem(CUSTOM_CATEGORIES_KEY)
    if (storedCategories) {
      try {
        setCustomCategories(JSON.parse(storedCategories))
      } catch (error) {
        console.error('Failed to load custom categories:', error)
      }
    }
  }, [])

  // Save expenses to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses))
  }, [expenses])

  // Save custom categories to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(CUSTOM_CATEGORIES_KEY, JSON.stringify(customCategories))
  }, [customCategories])

  const handleAddExpense = (expense: Expense) => {
    if (editingExpense) {
      // Update existing expense
      setExpenses(expenses.map(e => e.id === editingExpense.id ? expense : e))
      setEditingExpense(null)
    } else {
      // Add new expense
      setExpenses([...expenses, expense])
    }
  }

  const handleDeleteExpense = (id: string) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      setExpenses(expenses.filter(e => e.id !== id))
    }
  }

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense)
  }

  const handleCancelEdit = () => {
    setEditingExpense(null)
  }

  const handleAddCustomCategory = (category: string) => {
    if (!customCategories.includes(category)) {
      setCustomCategories([...customCategories, category])
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            💰 Bucks2Bar
          </h1>
          <p className="text-slate-300 text-lg">
            Smart expense tracking with persistent storage and detailed analytics
          </p>
        </header>

        {/* Expense Form */}
        <ExpenseForm 
          onAddExpense={handleAddExpense}
          editingExpense={editingExpense}
          onCancelEdit={handleCancelEdit}
          customCategories={customCategories}
          onAddCustomCategory={handleAddCustomCategory}
        />

        {/* Tab Navigation */}
        <div className="mt-8 bg-slate-800 rounded-xl shadow-2xl overflow-hidden border border-slate-700">
          {/* Tab Buttons */}
          <div className="flex border-b border-slate-700 bg-slate-900">
            <button
              onClick={() => setActiveTab('list')}
              className={`flex-1 py-4 px-6 font-semibold transition-all duration-300 ${
                activeTab === 'list'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white border-b-4 border-cyan-400'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              📝 Expenses
            </button>
            <button
              onClick={() => setActiveTab('charts')}
              className={`flex-1 py-4 px-6 font-semibold transition-all duration-300 ${
                activeTab === 'charts'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white border-b-4 border-cyan-400'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              📊 Charts
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`flex-1 py-4 px-6 font-semibold transition-all duration-300 ${
                activeTab === 'reports'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white border-b-4 border-cyan-400'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              📋 Reports
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {activeTab === 'list' && (
              <ExpenseList 
                expenses={expenses} 
                onDelete={handleDeleteExpense}
                onEdit={handleEditExpense}
              />
            )}
            {activeTab === 'charts' && <ChartsTab expenses={expenses} />}
            {activeTab === 'reports' && <ReportsTab expenses={expenses} />}
          </div>
        </div>
      </div>
    </div>
  )
}

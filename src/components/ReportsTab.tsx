'use client'

import { useRef, useState } from 'react'
import { Expense } from '@/types'
import {
  getWeeklyReport,
  getMonthlyReport,
  getYearlyReport,
  getCategoryBreakdown,
  getTotalExpenses,
  getAverageExpense,
  getTopCategories,
} from '@/utils/dataProcessing'
import { generatePDF } from '@/utils/pdfGenerator'

interface ReportsTabProps {
  expenses: Expense[]
}

export default function ReportsTab({ expenses }: ReportsTabProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<'weekly' | 'monthly' | 'yearly'>('monthly')
  const [isGenerating, setIsGenerating] = useState(false)
  const reportRef = useRef<HTMLDivElement>(null)

  const weeklyReport = getWeeklyReport(expenses)
  const monthlyReport = getMonthlyReport(expenses)
  const yearlyReport = getYearlyReport(expenses)
  const categoryBreakdown = getCategoryBreakdown(expenses)

  const getCurrentReport = () => {
    switch (selectedPeriod) {
      case 'weekly':
        return { total: weeklyReport.total, period: 'This Week', data: weeklyReport }
      case 'monthly':
        return { total: monthlyReport.total, period: 'This Month', data: monthlyReport }
      case 'yearly':
        return { total: yearlyReport.total, period: 'This Year', data: yearlyReport }
    }
  }

  const report = getCurrentReport()

  const handleDownloadPDF = async () => {
    if (!reportRef.current) return

    setIsGenerating(true)
    try {
      await generatePDF(reportRef.current, selectedPeriod)
    } catch (error) {
      console.error('Error generating PDF:', error)
      alert('Failed to generate PDF')
    }
    setIsGenerating(false)
  }

  const totalExpenses = getTotalExpenses(expenses)
  const averageExpense = getAverageExpense(expenses)
  const topCategories = getTopCategories(expenses)

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-4">📋 Reports & Summary</h2>

        {/* Period Selection */}
        <div className="flex gap-3 mb-6 flex-wrap">
          {[
            { id: 'weekly', label: 'Weekly' },
            { id: 'monthly', label: 'Monthly' },
            { id: 'yearly', label: 'Yearly' },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setSelectedPeriod(btn.id as any)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                selectedPeriod === btn.id
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg hover:shadow-cyan-500/50'
                  : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Download PDF Button */}
        <button
          onClick={handleDownloadPDF}
          disabled={isGenerating || expenses.length === 0}
          className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
            isGenerating || expenses.length === 0
              ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-red-600 to-pink-600 text-white hover:from-red-500 hover:to-pink-500 shadow-lg hover:shadow-red-500/50'
          }`}
        >
          {isGenerating ? '⏳ Generating PDF...' : '📥 Download PDF Report'}
        </button>
      </div>

      {/* Report Content */}
      <div ref={reportRef} className="bg-slate-800 rounded-xl shadow-2xl p-8 border border-slate-700">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-cyan-600 to-cyan-700 text-white p-6 rounded-lg hover:shadow-lg transition-all">
            <p className="text-sm opacity-90">Total Expenses</p>
            <p className="text-3xl font-bold">₹{totalExpenses.toFixed(2)}</p>
          </div>

          <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 text-white p-6 rounded-lg hover:shadow-lg transition-all">
            <p className="text-sm opacity-90">Average Expense</p>
            <p className="text-3xl font-bold">₹{averageExpense.toFixed(2)}</p>
          </div>

          <div className="bg-gradient-to-br from-violet-600 to-violet-700 text-white p-6 rounded-lg hover:shadow-lg transition-all">
            <p className="text-sm opacity-90">Total Transactions</p>
            <p className="text-3xl font-bold">{expenses.length}</p>
          </div>

          <div className="bg-gradient-to-br from-amber-600 to-amber-700 text-white p-6 rounded-lg hover:shadow-lg transition-all">
            <p className="text-sm opacity-90">{report.period}</p>
            <p className="text-3xl font-bold">₹{report.total.toFixed(2)}</p>
          </div>
        </div>

        {/* Period Report */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-slate-100 mb-4">{report.period} Breakdown</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-700 border-b-2 border-slate-600">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-200">Date/Period</th>
                  <th className="px-4 py-3 font-semibold text-slate-200 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {report.data.labels.map((label, index) => (
                  <tr
                    key={index}
                    className={`border-b border-slate-700 ${index % 2 === 0 ? 'bg-slate-800' : 'bg-slate-700/50'}`}
                  >
                    <td className="px-4 py-3 text-slate-300">{label}</td>
                    <td className="px-4 py-3 text-right font-semibold text-cyan-400">
                      ₹{report.data.data[index]?.toFixed(2) || '0.00'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Categories */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-slate-100 mb-4">Top Spending Categories</h3>
          <div className="space-y-3">
            {topCategories.length > 0 ? (
              topCategories.map((cat, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-slate-700 rounded-lg border border-slate-600 hover:border-cyan-500/50 transition-all">
                  <div className="flex items-center flex-1">
                    <div className="text-sm font-semibold text-slate-200 min-w-32">{cat.category}</div>
                    <div className="flex-1 mx-4 bg-slate-600 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full"
                        style={{
                          width: `${
                            (cat.amount /
                              Math.max(...topCategories.map((c) => c.amount))) *
                            100
                          }%`,
                        }}
                      ></div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-cyan-400">₹{cat.amount.toFixed(2)}</p>
                    <p className="text-xs text-slate-400">
                      {((cat.amount / totalExpenses) * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-slate-400">No expenses recorded yet</p>
            )}
          </div>
        </div>

        {/* Category Summary */}
        <div>
          <h3 className="text-xl font-bold text-slate-100 mb-4">Category Wise Summary</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-700 border-b-2 border-slate-600">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-200">Category</th>
                  <th className="px-4 py-3 font-semibold text-slate-200 text-right">Total Amount</th>
                  <th className="px-4 py-3 font-semibold text-slate-200 text-right">Percentage</th>
                </tr>
              </thead>
              <tbody>
                {categoryBreakdown.labels.map((category, index) => (
                  <tr
                    key={index}
                    className={`border-b border-slate-700 ${index % 2 === 0 ? 'bg-slate-800' : 'bg-slate-700/50'}`}
                  >
                    <td className="px-4 py-3 text-slate-300">{category}</td>
                    <td className="px-4 py-3 text-right font-semibold text-cyan-400">
                      ₹{categoryBreakdown.data[index].toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-right text-slate-400">
                      {((categoryBreakdown.data[index] / totalExpenses) * 100).toFixed(1)}%
                    </td>
                  </tr>
                ))}
                <tr className="bg-gradient-to-r from-cyan-900 to-blue-900 font-bold border-t-2 border-slate-600">
                  <td className="px-4 py-3">Total</td>
                  <td className="px-4 py-3 text-right text-cyan-300">
                    ₹{totalExpenses.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-right text-cyan-300">100%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

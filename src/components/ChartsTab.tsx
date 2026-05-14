'use client'

import { useState } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bar, Pie, Line } from 'react-chartjs-2'
import { Expense } from '@/types'
import {
  getWeeklyReport,
  getMonthlyReport,
  getYearlyReport,
  getCategoryBreakdown,
  getDailyHistogram,
} from '@/utils/dataProcessing'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
)

interface ChartsTabProps {
  expenses: Expense[]
}

const COLORS = [
  '#FF6384',
  '#36A2EB',
  '#FFCE56',
  '#4BC0C0',
  '#9966FF',
  '#FF9F40',
  '#FF6384',
  '#C9CBCF',
]

export default function ChartsTab({ expenses }: ChartsTabProps) {
  const [chartType, setChartType] = useState<'weekly' | 'monthly' | 'yearly' | 'category' | 'histogram'>('weekly')

  const weeklyReport = getWeeklyReport(expenses)
  const monthlyReport = getMonthlyReport(expenses)
  const yearlyReport = getYearlyReport(expenses)
  const categoryBreakdown = getCategoryBreakdown(expenses)
  const dailyHistogram = getDailyHistogram(expenses)

  const getChartData = () => {
    switch (chartType) {
      case 'weekly':
        return {
          labels: weeklyReport.labels,
          datasets: [
            {
              label: 'Weekly Expenses',
              data: weeklyReport.data,
              backgroundColor: '#36A2EB',
              borderColor: '#2E7CB6',
              borderWidth: 2,
            },
          ],
        }
      case 'monthly':
        return {
          labels: monthlyReport.labels.filter((_, i) => monthlyReport.data[i] > 0),
          datasets: [
            {
              label: 'Monthly Expenses',
              data: monthlyReport.data.filter((d) => d > 0),
              backgroundColor: '#4BC0C0',
              borderColor: '#2E8B8B',
              borderWidth: 2,
            },
          ],
        }
      case 'yearly':
        return {
          labels: yearlyReport.labels,
          datasets: [
            {
              label: 'Yearly Expenses',
              data: yearlyReport.data,
              backgroundColor: '#FF9F40',
              borderColor: '#CC7F33',
              borderWidth: 2,
            },
          ],
        }
      case 'category':
        return {
          labels: categoryBreakdown.labels,
          datasets: [
            {
              label: 'Expenses by Category',
              data: categoryBreakdown.data,
              backgroundColor: COLORS.slice(0, categoryBreakdown.labels.length),
              borderColor: '#fff',
              borderWidth: 2,
            },
          ],
        }
      case 'histogram':
        return {
          labels: dailyHistogram.labels,
          datasets: [
            {
              label: 'Daily Expenses',
              data: dailyHistogram.data,
              backgroundColor: '#9966FF',
              borderColor: '#663399',
              borderWidth: 2,
            },
          ],
        }
      default:
        return { labels: [], datasets: [] }
    }
  }

  const chartData = getChartData()

  const renderChart = () => {
    if (expenses.length === 0) {
      return (
        <div className="flex items-center justify-center h-96 text-slate-400">
          <p>No expenses yet. Add some expenses to see charts!</p>
        </div>
      )
    }

    switch (chartType) {
      case 'category':
        return (
          <div className="relative h-96 w-full">
            <Pie
              data={chartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'bottom',
                    labels: {
                      color: '#e2e8f0',
                      font: { size: 12 }
                    }
                  },
                  title: {
                    display: true,
                    text: 'Expenses by Category (Pie Chart)',
                    color: '#e2e8f0',
                    font: { size: 16, weight: 'bold' }
                  },
                },
              }}
            />
          </div>
        )
      case 'histogram':
        return (
          <div className="relative h-96 w-full">
            <Line
              data={chartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    display: true,
                    labels: {
                      color: '#e2e8f0',
                      font: { size: 12 }
                    }
                  },
                  title: {
                    display: true,
                    text: 'Daily Expenses (Histogram)',
                    color: '#e2e8f0',
                    font: { size: 16, weight: 'bold' }
                  },
                },
                scales: {
                  y: {
                    beginAtZero: true,
                    ticks: { color: '#cbd5e1' },
                    grid: { color: '#475569' }
                  },
                  x: {
                    ticks: { color: '#cbd5e1' },
                    grid: { color: '#475569' }
                  }
                },
              }}
            />
          </div>
        )
      default:
        return (
          <div className="relative h-96 w-full">
            <Bar
              data={chartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    display: true,
                    labels: {
                      color: '#e2e8f0',
                      font: { size: 12 }
                    }
                  },
                  title: {
                    display: true,
                    text:
                      chartType === 'weekly'
                        ? 'Weekly Expenses (Bar Chart)'
                        : chartType === 'monthly'
                        ? 'Monthly Expenses (Bar Chart)'
                        : 'Yearly Expenses (Bar Chart)',
                    color: '#e2e8f0',
                    font: { size: 16, weight: 'bold' }
                  },
                },
                scales: {
                  y: {
                    beginAtZero: true,
                    ticks: { color: '#cbd5e1' },
                    grid: { color: '#475569' }
                  },
                  x: {
                    ticks: { color: '#cbd5e1' },
                    grid: { color: '#475569' }
                  }
                },
              }}
            />
          </div>
        )
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-4">📊 Chart View</h2>

        {/* Chart Type Buttons */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { id: 'weekly', label: '📅 Weekly' },
            { id: 'monthly', label: '📊 Monthly' },
            { id: 'yearly', label: '📈 Yearly' },
            { id: 'category', label: '🥧 Category' },
            { id: 'histogram', label: '📉 Histogram' },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setChartType(btn.id as any)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                chartType === btn.id
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg hover:shadow-cyan-500/50'
                  : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chart Container */}
      <div className="bg-slate-700 p-6 rounded-xl border border-slate-600 hover:border-cyan-500/30 transition-all">
        {renderChart()}
      </div>
    </div>
  )
}

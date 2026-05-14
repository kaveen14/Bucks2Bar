import { Expense } from '@/types'
import { startOfWeek, startOfMonth, startOfYear, isSameWeek, isSameMonth, isSameYear } from 'date-fns'

export const getWeeklyReport = (expenses: Expense[]) => {
  const weeklyData: { [key: string]: number } = {}
  const today = new Date()
  const weekStart = startOfWeek(today)

  expenses.forEach((expense) => {
    const expenseDate = new Date(expense.date)
    if (isSameWeek(expenseDate, today)) {
      const dayName = expenseDate.toLocaleDateString('en-US', { weekday: 'short' })
      weeklyData[dayName] = (weeklyData[dayName] || 0) + expense.amount
    }
  })

  return {
    labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    data: Object.values(weeklyData),
    total: Object.values(weeklyData).reduce((a, b) => a + b, 0),
  }
}

export const getMonthlyReport = (expenses: Expense[]) => {
  const monthlyData: { [key: string]: number } = {}
  const today = new Date()

  expenses.forEach((expense) => {
    const expenseDate = new Date(expense.date)
    if (isSameMonth(expenseDate, today)) {
      const day = expenseDate.getDate().toString()
      monthlyData[day] = (monthlyData[day] || 0) + expense.amount
    }
  })

  const labels = Array.from({ length: 31 }, (_, i) => (i + 1).toString())
  const data = labels.map((day) => monthlyData[day] || 0)

  return {
    labels,
    data,
    total: data.reduce((a, b) => a + b, 0),
  }
}

export const getYearlyReport = (expenses: Expense[]) => {
  const yearlyData: { [key: string]: number } = {}
  const today = new Date()
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

  expenses.forEach((expense) => {
    const expenseDate = new Date(expense.date)
    if (isSameYear(expenseDate, today)) {
      const monthIndex = expenseDate.getMonth()
      const monthName = months[monthIndex]
      yearlyData[monthName] = (yearlyData[monthName] || 0) + expense.amount
    }
  })

  const data = months.map((month) => yearlyData[month] || 0)

  return {
    labels: months,
    data,
    total: data.reduce((a, b) => a + b, 0),
  }
}

export const getCategoryBreakdown = (expenses: Expense[]) => {
  const categoryData: { [key: string]: number } = {}

  expenses.forEach((expense) => {
    categoryData[expense.category] = (categoryData[expense.category] || 0) + expense.amount
  })

  return {
    labels: Object.keys(categoryData),
    data: Object.values(categoryData),
    total: Object.values(categoryData).reduce((a, b) => a + b, 0),
  }
}

export const getDailyHistogram = (expenses: Expense[]) => {
  const dailyData: { [key: string]: number } = {}

  expenses.forEach((expense) => {
    const date = expense.date
    dailyData[date] = (dailyData[date] || 0) + expense.amount
  })

  const sortedDates = Object.keys(dailyData).sort()
  const data = sortedDates.map((date) => dailyData[date])

  return {
    labels: sortedDates,
    data,
    total: data.reduce((a, b) => a + b, 0),
  }
}

export const getTotalExpenses = (expenses: Expense[]): number => {
  return expenses.reduce((total, expense) => total + expense.amount, 0)
}

export const getAverageExpense = (expenses: Expense[]): number => {
  if (expenses.length === 0) return 0
  return getTotalExpenses(expenses) / expenses.length
}

export const getTopCategories = (expenses: Expense[], limit = 5) => {
  const categoryData = getCategoryBreakdown(expenses)
  const categoryArray = categoryData.labels.map((label, index) => ({
    category: label,
    amount: categoryData.data[index],
  }))

  return categoryArray.sort((a, b) => b.amount - a.amount).slice(0, limit)
}

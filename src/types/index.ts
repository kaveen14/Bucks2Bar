export interface Expense {
  id: string
  amount: number
  category: string
  date: string
  description: string
  accountType: 'Cash' | 'Account'
  customCategory?: string
}

export interface Report {
  period: string
  totalAmount: number
  categoryBreakdown: { [key: string]: number }
  expenses: Expense[]
}

export interface ChartData {
  labels: string[]
  datasets: Array<{
    label: string
    data: number[]
    backgroundColor?: string | string[]
    borderColor?: string | string[]
    borderWidth?: number
  }>
}

import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bucks2Bar - Money Tracking Tool',
  description: 'Track your expenses with weekly, monthly, and yearly reports',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-blue-50 to-indigo-100">
        {children}
      </body>
    </html>
  )
}

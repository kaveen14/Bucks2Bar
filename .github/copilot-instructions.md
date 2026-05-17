# Bucks2Bar Project Instructions

## Project Overview
Bucks2Bar is a modern money tracking application built with Next.js and React. It helps users track daily expenses and generates interactive reports with various chart visualizations (bar charts, pie charts, histograms).

## Key Features
- Daily expense tracking with categories and descriptions
- Automated weekly, monthly, and yearly reports
- Interactive charts using Chart.js
- PDF export functionality for reports
- Responsive design with Tailwind CSS
- Two-tab interface (Charts & Reports) with bottom menu navigation

## Project Structure
- `src/app/` - Next.js App Router pages and layouts
- `src/components/` - React components (ExpenseForm, ChartsTab, ReportsTab)
- `src/utils/` - Utility functions for data processing and PDF generation
- `src/types/` - TypeScript type definitions
- Configuration files: `tsconfig.json`, `tailwind.config.ts`, `next.config.js`

## Development Guidelines

### Adding New Components
1. Create components in `src/components/` directory
2. Use TypeScript for type safety
3. Ensure components are client-side with `'use client'` directive when needed

### Adding Utility Functions
1. Place data processing utilities in `src/utils/dataProcessing.ts`
2. Keep utility functions pure and testable

### Styling
- Use Tailwind CSS classes for styling
- Add global styles to `src/app/globals.css`
- Follow the existing color scheme (blue/indigo gradient)

## Running the Project

### Prerequisites
- Node.js v18+ 
- npm v9+

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Access at http://localhost:3000

### Production Build
```bash
npm run build
npm start
```

## Key Technologies
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Chart.js**: Charting library
- **jsPDF + html2canvas**: PDF generation
- **Material-UI**: Professional UI components

## Important Notes
- All expense data is stored in React state (in-memory)
- For persistent storage, integrate a backend database
- PDF generation requires html2canvas which captures DOM as images
- The app uses UUID for unique expense IDs

## Common Tasks

### Add a New Expense Category
Edit `src/components/ExpenseForm.tsx` - modify the `CATEGORIES` array

### Change Chart Colors
Edit `src/components/ChartsTab.tsx` - modify the `COLORS` array

### Modify Report Layout
Edit `src/components/ReportsTab.tsx` - adjust the JSX structure and Tailwind classes

### Adjust Data Processing Logic
Edit `src/utils/dataProcessing.ts` - modify calculation functions

## Debugging
- Use browser DevTools for client-side debugging
- Console logs work normally in client components
- Check Next.js error messages in terminal during development

## Future Enhancements
- Add backend API for data persistence
- Implement user authentication
- Add data export to CSV
- Real-time analytics dashboard
- Budget setting and tracking
- Recurring expense support

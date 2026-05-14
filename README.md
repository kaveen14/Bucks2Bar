# Bucks2Bar - Money Tracking Tool 💰

A modern, interactive expense tracking application built with **Next.js**, **React**, and **Chart.js**. Track your daily expenses and get automated weekly, monthly, and yearly reports with beautiful visualizations.

## 🌟 Features

- **Daily Expense Tracking**: Input daily expenses with amount, category, date, and description
- **Multiple Report Views**: 
  - Weekly breakdown
  - Monthly breakdown
  - Yearly breakdown
  - Category-wise analysis
- **Interactive Charts**:
  - 📊 Bar Charts for period-based analysis
  - 🥧 Pie Charts for category distribution
  - 📉 Histogram/Line Charts for daily trends
- **Detailed Reports**:
  - Summary statistics (total, average, count)
  - Period-wise breakdown tables
  - Top spending categories
  - Category-wise percentage distribution
- **PDF Export**: Download reports in PDF format with all charts and tables
- **Responsive Design**: Mobile-friendly UI using Tailwind CSS
- **Material-UI Components**: Professional looking tab navigation and UI elements

## 🛠️ Technology Stack

- **Frontend Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Chart.js with react-chartjs-2
- **PDF Generation**: jsPDF + html2canvas
- **UI Library**: Material-UI
- **State Management**: React Hooks

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **npm** (v9 or higher)

## 🚀 Installation & Setup

### 1. Install Node.js and npm
If you haven't already installed Node.js, download it from [https://nodejs.org/](https://nodejs.org/)

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```

The application will be available at: **http://localhost:3000**

## 📁 Project Structure

```
bucks2bar/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx             # Main page with tabs
│   │   └── globals.css          # Global styles
│   ├── components/
│   │   ├── ExpenseForm.tsx      # Daily expense input form
│   │   ├── ChartsTab.tsx        # Chart visualizations
│   │   └── ReportsTab.tsx       # Reports and summary
│   ├── utils/
│   │   ├── dataProcessing.ts   # Data aggregation & calculations
│   │   └── pdfGenerator.ts     # PDF export functionality
│   └── types/
│       └── index.ts             # TypeScript type definitions
├── public/                      # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

## 🎯 How to Use

### Adding Expenses
1. Fill in the **Add Expense** form at the top
2. Enter:
   - **Amount**: The expense amount
   - **Category**: Choose from predefined categories
   - **Date**: Select the date of expense
   - **Description**: Optional notes
3. Click **"Add Expense"** button

### Viewing Charts
1. Click the **"📊 Charts"** tab at the bottom
2. Use the chart type buttons to switch between:
   - Weekly Bar Chart
   - Monthly Bar Chart
   - Yearly Bar Chart
   - Category Pie Chart
   - Daily Histogram

### Generating Reports
1. Click the **"📋 Reports"** tab at the bottom
2. Select the period (Weekly, Monthly, or Yearly)
3. View:
   - Summary statistics
   - Period breakdown table
   - Top spending categories
   - Category-wise summary
4. Click **"📥 Download PDF Report"** to export

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 📦 Dependencies

### Core Dependencies
- **next**: ^14.0.0 - React framework
- **react**: ^18.2.0 - UI library
- **react-dom**: ^18.2.0 - DOM rendering
- **chart.js**: ^4.4.0 - Charting library
- **react-chartjs-2**: ^5.2.0 - React wrapper for Chart.js
- **@mui/material**: ^5.14.0 - Material Design components
- **jspdf**: ^2.5.1 - PDF generation
- **html2canvas**: ^1.4.1 - HTML to image conversion
- **date-fns**: ^2.30.0 - Date utilities
- **uuid**: ^9.0.0 - Unique ID generation

## 🎨 Customization

### Change Categories
Edit the `CATEGORIES` array in `src/components/ExpenseForm.tsx`:
```typescript
const CATEGORIES = [
  'Food',
  'Transportation',
  'Entertainment',
  // Add your custom categories here
]
```

### Modify Chart Colors
Edit the `COLORS` array in `src/components/ChartsTab.tsx`:
```typescript
const COLORS = [
  '#FF6384',
  '#36A2EB',
  // Add more colors
]
```

### Adjust Styling
Edit `src/app/globals.css` for global styles or modify Tailwind configuration in `tailwind.config.ts`.

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
npm run dev -- -p 3001
```

### Clear Cache and Reinstall
```bash
rm -rf node_modules package-lock.json
npm install
```

### PDF Generation Issues
Ensure html2canvas and jsPDF are properly installed:
```bash
npm install --save html2canvas jspdf
```

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to fork the project and submit pull requests.

## 📞 Support

For issues, questions, or suggestions, please open an issue on the project repository.

---

Made with ❤️ for better expense tracking

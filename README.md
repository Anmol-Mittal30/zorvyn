# 🚀 Finance Dashboard UI

A premium, interactive finance dashboard built with React and Vite. This frontend project focuses on clean component design, smooth UI animations, and useful personal finance tools.

## ✨ What makes this project special

- 🎨 **Glassmorphism-inspired UI** with animated cards and responsive theme toggling
- 📊 **Dynamic data visualizations** using `recharts`
- 🧠 **Budget tracking and smart insight panel** to analyze spending habits
- 🔐 **Viewer / Admin role modes** for read-only browsing and data management
- 🗃️ **Advanced transaction table** with filtering, sorting, and pagination
- ☁️ **Simulated async API** using `mockApi.js` with localStorage persistence
- 💾 **One-click data export** to CSV and JSON

## 🧩 Main features

- Load and persist finance data locally using browser storage
- Responsive overview cards for balance, income, expense, and budget status
- Editable monthly budget goal with progress indicator and over-budget alerts
- Trend chart showing income vs expense over time
- Pie chart displaying category-level spending breakdown
- Search, filter, and sort transaction history in real time
- Paginated transaction list for smoother browsing
- Admin-only controls to add and delete transactions
- Theme selection preserved across refreshes

## 🛠️ Tech stack

- React 19
- Vite
- `recharts` for charts
- `lucide-react` for icons
- Pure CSS for styling and responsive layout
- React Hooks for state management (`useState`, `useEffect`, `useMemo`)

## 📁 Project structure

- `src/App.jsx` - application shell, role selection, export logic, and theme persistence
- `src/hooks/useFinanceData.js` - custom hook for data loading, updates, and persistence
- `src/components/Header.jsx` - top bar with export buttons, theme toggle, and role selector
- `src/components/AdminPanel.jsx` - expandable form for adding new transactions
- `src/components/DashboardOverview.jsx` - analytics cards, budget editor, and charts
- `src/components/TransactionList.jsx` - searchable, sortable, paginated transactions table
- `src/mockApi.js` - simulated API layer with `localStorage` persistence and fake network delay
- `src/components/MockData.js` - seed transaction data used on first load

## 🚀 Run locally

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

### 3. Open the app

Open the URL shown in the terminal, usually `http://localhost:5173`

## 💡 Notes

- `Admin` mode unlocks adding and deleting transactions
- `Viewer` mode is read-only
- Budget and transactions are saved in the browser so your changes persist after reload
- Export buttons generate files directly in the browser

## 📦 Main dependencies

- `react`
- `react-dom`
- `vite`
- `recharts`
- `lucide-react`

## ✅ Summary

This project is a frontend-only finance dashboard with a polished UI, modular component structure, and useful analytics. It is designed for easy extension into a larger finance application.

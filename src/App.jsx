import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import AdminPanel from './components/AdminPanel';
import DashboardOverview from './components/DashboardOverview';
import TransactionList from './components/TransactionList';
import LoadingScreen from './components/LoadingScreen';
import { useFinanceData } from './hooks/useFinanceData';
import './App.css';

function App() {
  const [role, setRole] = useState('viewer');
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  
  // Load finance data and actions from the custom hook
  const { 
    isLoading, 
    transactions, 
    budgetGoal, 
    addTransaction, 
    deleteTransaction, 
    updateBudget 
  } = useFinanceData();

  useEffect(() => {
    document.documentElement.className = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  const exportCSV = () => {
    const headers = ['Date,Description,Category,Type,Amount'];
    const csvData = transactions.map(t => `"${t.date}","${t.description}","${t.category}","${t.type}",${t.amount}`);
    const blob = new Blob([[...headers, ...csvData].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'finance_export.csv';
    a.click();
  };

  const exportJSON = () => {
    const dataStr = JSON.stringify(transactions, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'finance_export.json';
    a.click();
  };

  if (isLoading) return <LoadingScreen />;

  return (
    <div className="app-container slide-in">
      <Header 
        theme={theme} 
        toggleTheme={toggleTheme} 
        role={role} 
        setRole={setRole} 
        exportCSV={exportCSV} 
        exportJSON={exportJSON} 
      />

      <main className="app-main">
        {role === 'admin' && <AdminPanel onAddTransaction={addTransaction} />}

        <DashboardOverview 
          transactions={transactions} 
          budgetGoal={budgetGoal} 
          setBudgetGoal={updateBudget} 
        />
        
        <TransactionList 
          transactions={transactions} 
          role={role} 
          deleteTransaction={(id) => deleteTransaction(id, role)} 
        />
      </main>
    </div>
  );
}

export default App;
import React, { useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { Wallet, TrendingUp, TrendingDown, Target, Zap, Edit2 } from 'lucide-react';
import { getSummaryStats } from './MockData';
import './DashboardOverview.css';

// format currency helper
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
};

const DashboardOverview = ({ transactions, budgetGoal, setBudgetGoal }) => {
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [tempBudget, setTempBudget] = useState(budgetGoal);

  const stats = getSummaryStats(transactions);
  const expenses = transactions.filter(t => t.type === 'expense');
  
  const categoryTotals = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const pieData = Object.keys(categoryTotals).map(key => ({ name: key, value: categoryTotals[key] }));
  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  const dateTotals = transactions.reduce((acc, curr) => {
    if (!acc[curr.date]) acc[curr.date] = { date: curr.date, income: 0, expense: 0 };
    if (curr.type === 'income') acc[curr.date].income += curr.amount;
    else acc[curr.date].expense += curr.amount;
    return acc;
  }, {});
  const barData = Object.values(dateTotals).sort((a, b) => new Date(a.date) - new Date(b.date));

  const highestCategory = pieData.length > 0 ? pieData.reduce((prev, current) => (prev.value > current.value) ? prev : current).name : 'None';
  const savingsRate = stats.totalIncome > 0 ? ((stats.totalBalance / stats.totalIncome) * 100).toFixed(1) : 0;
  
  // Budget calculations and progress tracking
  const budgetPercentage = budgetGoal > 0 ? Math.min((stats.totalExpense / budgetGoal) * 100, 100).toFixed(1) : 0;
  const isOverBudget = stats.totalExpense > budgetGoal;

  const handleBudgetSubmit = (e) => {
    if (e.key === 'Enter') {
      setBudgetGoal(parseFloat(tempBudget) || 0);
      setIsEditingBudget(false);
    }
  };

  return (
    <div className="overview-container fade-in delay-1">
      <div className="summary-cards">
        <div className="card hover-lift">
          <div className="card-header"><h3>Net Balance</h3><Wallet size={20} color="var(--primary)" /></div>
          <p className="card-amount">{formatCurrency(stats.totalBalance)}</p>
        </div>
        <div className="card hover-lift">
          <div className="card-header"><h3>Total Income</h3><TrendingUp size={20} color="#10b981" /></div>
          <p className="card-amount">{formatCurrency(stats.totalIncome)}</p>
        </div>
        <div className="card hover-lift">
          <div className="card-header"><h3>Total Expenses</h3><TrendingDown size={20} color="#ef4444" /></div>
          <p className="card-amount">{formatCurrency(stats.totalExpense)}</p>
        </div>
        
        {/* Budget tracker card */}
        <div className="card hover-lift">
          <div className="card-header">
            <h3>Monthly Budget</h3>
            <button onClick={() => setIsEditingBudget(!isEditingBudget)} style={{background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)'}}>
              <Edit2 size={16} />
            </button>
          </div>
          {isEditingBudget ? (
            <input 
              type="number" 
              value={tempBudget} 
              onChange={(e) => setTempBudget(e.target.value)}
              onKeyDown={handleBudgetSubmit}
              autoFocus
              onBlur={() => setIsEditingBudget(false)}
              style={{ width: '100%', padding: '5px', background: 'var(--bg-color)', color: 'var(--text-main)', border: 'var(--glass-border)', borderRadius: '5px' }}
            />
          ) : (
            <p className="card-amount">{formatCurrency(budgetGoal)}</p>
          )}
          <div style={{ marginTop: '15px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '5px', color: 'var(--text-muted)' }}>
              <span>{budgetPercentage}% Used</span>
              <span>{isOverBudget ? 'Over Budget!' : `${formatCurrency(budgetGoal - stats.totalExpense)} left`}</span>
            </div>
            <div style={{ width: '100%', height: '8px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ 
                width: `${budgetPercentage}%`, 
                height: '100%', 
                backgroundColor: isOverBudget ? '#ef4444' : '#10b981',
                transition: 'width 0.5s ease, background-color 0.5s ease'
              }}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="insights-section slide-in delay-2">
        <div style={{display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px'}}>
          <Zap size={20} color="#f59e0b" /> 
          <strong style={{fontSize: '18px', color: 'var(--text-main)'}}>Financial Insights</strong>
        </div>
        <ul style={{margin: 0, paddingLeft: '20px', lineHeight: '1.6'}}>
          <li>Your highest spending category is <strong>{highestCategory}</strong>.</li>
          {isOverBudget && <li style={{color: '#ef4444', fontWeight: 'bold'}}>Warning: You have exceeded your monthly budget goal!</li>}
          {savingsRate > 20 ? (
            <li style={{color: '#10b981'}}>Great job! You are saving {savingsRate}% of your income, which is above the recommended 20% rule.</li>
          ) : (
            <li style={{color: '#f59e0b'}}>Observation: Your savings rate is below 20%. Consider reducing expenses in {highestCategory}.</li>
          )}
        </ul>
      </div>

      <div className="charts-container slide-in delay-3">
        <div className="chart-box">
          <h3>Income vs Expense Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
              <XAxis dataKey="date" stroke="var(--text-muted)" />
              <YAxis stroke="var(--text-muted)" tickFormatter={(value) => `$${value}`} />
              <Tooltip formatter={(value) => formatCurrency(value)} contentStyle={{backgroundColor: 'var(--card-bg)', border: 'var(--glass-border)', borderRadius: '10px', backdropFilter: 'blur(10px)'}} />
              <Bar dataKey="income" fill="#10b981" name="Income" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expense" fill="#ef4444" name="Expense" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-box">
          <h3>Spending by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={70} outerRadius={110} fill="#8884d8" paddingAngle={5} dataKey="value" label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value)} contentStyle={{backgroundColor: 'var(--card-bg)', border: 'var(--glass-border)', borderRadius: '10px', backdropFilter: 'blur(10px)'}} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
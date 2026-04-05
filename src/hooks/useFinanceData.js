import { useState, useEffect } from 'react';
import { api } from '../mockApi';

export const useFinanceData = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [transactions, setTransactions] = useState([]);
  const [budgetGoal, setBudgetGoal] = useState(2000);

  // Load initial finance data when the app starts
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      const data = await api.fetchData();
      setTransactions(data.transactions);
      setBudgetGoal(data.budget);
      setIsLoading(false);
    };
    loadData();
  }, []);

  const addTransaction = async (newTx) => {
    const updatedTransactions = [newTx, ...transactions];
    setTransactions(updatedTransactions);
    await api.saveTransactions(updatedTransactions);
  };

  const deleteTransaction = async (id, role) => {
    if (role === 'admin') {
      const updatedTransactions = transactions.filter(t => t.id !== id);
      setTransactions(updatedTransactions);
      await api.saveTransactions(updatedTransactions);
    }
  };

  const updateBudget = async (newBudget) => {
    setBudgetGoal(newBudget);
    await api.saveBudget(newBudget);
  };

  return {
    isLoading,
    transactions,
    budgetGoal,
    addTransaction,
    deleteTransaction,
    updateBudget
  };
};
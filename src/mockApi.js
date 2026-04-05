import { mockTransactions } from './components/MockData';

const NETWORK_DELAY = 1200; 

export const api = {
  fetchData: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const saved = localStorage.getItem('finance_transactions');
        const budget = localStorage.getItem('finance_budget');
        resolve({
          transactions: saved ? JSON.parse(saved) : mockTransactions,
          budget: budget ? parseFloat(budget) : 2000
        });
      }, NETWORK_DELAY);
    });
  },

  saveTransactions: (transactions) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.setItem('finance_transactions', JSON.stringify(transactions));
        resolve({ status: 200, message: "Success" });
      }, 400);
    });
  },

  saveBudget: (budget) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.setItem('finance_budget', budget.toString());
        resolve({ status: 200, message: "Success" });
      }, 400);
    });
  }
};
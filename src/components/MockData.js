// src/components/MockData.js

export const mockTransactions = [
  { id: 1, date: "2026-04-01", description: "Salary", amount: 4500, category: "Income", type: "income" },
  { id: 2, date: "2026-04-02", description: "Grocery Store", amount: 150, category: "Food", type: "expense" },
  { id: 3, date: "2026-04-03", description: "Electric Bill", amount: 95, category: "Utilities", type: "expense" },
  { id: 4, date: "2026-04-04", description: "Freelance Client", amount: 800, category: "Income", type: "income" },
  { id: 5, date: "2026-04-05", description: "Restaurant", amount: 60, category: "Food", type: "expense" },
  { id: 6, date: "2026-04-05", description: "Internet", amount: 80, category: "Utilities", type: "expense" },
  { id: 7, date: "2026-04-06", description: "Gas Station", amount: 45, category: "Transport", type: "expense" },
  { id: 8, date: "2026-04-07", description: "Movie Tickets", amount: 30, category: "Entertainment", type: "expense" },
  { id: 9, date: "2026-04-08", description: "Gym Membership", amount: 50, category: "Health", type: "expense" },
  { id: 10, date: "2026-04-09", description: "Grocery Store", amount: 120, category: "Food", type: "expense" }
];

// Helper for computing summary statistics
export const getSummaryStats = (transactions) => {
  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach(transaction => {
    if (transaction.type === 'income') {
      totalIncome += transaction.amount;
    } else {
      totalExpense += transaction.amount;
    }
  });

  return {
    totalIncome,
    totalExpense,
    totalBalance: totalIncome - totalExpense
  };
};
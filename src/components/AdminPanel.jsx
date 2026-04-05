import React from 'react';

const AdminPanel = ({ onAddTransaction }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const newTx = {
      id: Date.now(),
      date: e.target.date.value,
      description: e.target.description.value,
      amount: parseFloat(e.target.amount.value),
      category: e.target.category.value,
      type: e.target.type.value
    };
    onAddTransaction(newTx);
    e.target.reset();
  };

  return (
    <div className="admin-panel slide-down">
      <p>Admin Mode: Manage Financial Data</p>
      <form onSubmit={handleSubmit} className="transaction-form">
        <input type="date" name="date" required />
        <input type="text" name="description" placeholder="Description" required />
        <input type="number" name="amount" placeholder="Amount" min="0.01" step="0.01" required />
        <select name="category" required>
          <option value="Food">Food</option>
          <option value="Utilities">Utilities</option>
          <option value="Income">Income</option>
          <option value="Transport">Transport</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Health">Health</option>
          <option value="Misc">Misc</option>
        </select>
        <select name="type" required>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <button type="submit" className="add-btn">Add Data</button>
      </form>
    </div>
  );
};

export default AdminPanel;
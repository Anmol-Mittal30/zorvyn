import React, { useState, useMemo } from 'react';
import { Search, Trash2, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react';
import './TransactionList.css';

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
};

const TransactionList = ({ transactions, role, deleteTransaction }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [minAmount, setMinAmount] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') { direction = 'desc'; }
    setSortConfig({ key, direction });
  };

  const processedTransactions = useMemo(() => {
    let filtered = transactions.filter(t => {
      const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            t.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'all' ? true : t.type === filterType;
      const matchesAmount = minAmount === '' ? true : t.amount >= parseFloat(minAmount);
      return matchesSearch && matchesType && matchesAmount;
    });

    filtered.sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
    return filtered;
  }, [transactions, searchTerm, filterType, minAmount, sortConfig]);

  // Pagination Logic
  const totalPages = Math.ceil(processedTransactions.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = processedTransactions.slice(indexOfFirstItem, indexOfLastItem);

  // Reset to page 1 if filters change and current page is suddenly out of bounds
  if (currentPage > totalPages && totalPages > 0) {
    setCurrentPage(1);
  }

  return (
    <div className="transaction-container fade-in delay-4">
      <div className="transaction-header">
        <h2>Recent Transactions</h2>
        <div className="transaction-controls">
          <div className="search-bar">
            <Search size={18} color="var(--text-muted)" />
            <input type="text" placeholder="Search descriptions..." value={searchTerm} onChange={(e) => {setSearchTerm(e.target.value); setCurrentPage(1);}} />
          </div>
          <div className="search-bar">
            <span style={{color: 'var(--text-muted)', fontSize: '14px'}}>&ge; $</span>
            <input type="number" placeholder="Min amount..." value={minAmount} onChange={(e) => {setMinAmount(e.target.value); setCurrentPage(1);}} style={{width: '90px'}}/>
          </div>
          <select value={filterType} onChange={(e) => {setFilterType(e.target.value); setCurrentPage(1);}} className="filter-select">
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="transaction-table">
          <thead>
            <tr>
              <th onClick={() => requestSort('date')} style={{cursor: 'pointer'}}>Date <ArrowUpDown size={12}/></th>
              <th onClick={() => requestSort('description')} style={{cursor: 'pointer'}}>Description <ArrowUpDown size={12}/></th>
              <th onClick={() => requestSort('category')} style={{cursor: 'pointer'}}>Category <ArrowUpDown size={12}/></th>
              <th>Type</th>
              <th onClick={() => requestSort('amount')} style={{cursor: 'pointer'}}>Amount <ArrowUpDown size={12}/></th>
              {role === 'admin' && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {currentItems.length > 0 ? (
              currentItems.map((transaction, index) => (
                <tr key={transaction.id} className="row-animate" style={{animationDelay: `${index * 0.05}s`}}>
                  <td>{transaction.date}</td>
                  <td>{transaction.description}</td>
                  <td>{transaction.category}</td>
                  <td><span className={`type-badge ${transaction.type}`}>{transaction.type}</span></td>
                  <td className={`amount ${transaction.type}`}>{transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}</td>
                  {role === 'admin' && (
                    <td>
                      <button onClick={() => deleteTransaction(transaction.id)} className="delete-btn" title="Delete"><Trash2 size={16} /></button>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr><td colSpan={role === 'admin' ? "6" : "5"} className="empty-state">No data matches your filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* pagination controls */}
      {totalPages > 1 && (
        <div className="pagination-controls">
          <button 
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} 
            disabled={currentPage === 1}
            className="page-btn"
          >
            <ChevronLeft size={18} /> Prev
          </button>
          <span className="page-info">Page {currentPage} of {totalPages}</span>
          <button 
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} 
            disabled={currentPage === totalPages}
            className="page-btn"
          >
            Next <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
};

export default TransactionList;
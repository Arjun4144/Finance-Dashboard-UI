import React, { useState, useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Search, Plus, Filter, Trash2, Edit2, X } from 'lucide-react';
import { format } from 'date-fns';
import { categories } from '../data/mockData';

const Transactions = () => {
  const { transactions, role, addTransaction, deleteTransaction } = useFinance();
  
  // Local state for table features
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all'); // 'all', 'income', 'expense'
  const [sortBy, setSortBy] = useState('date'); // 'date', 'amount'
  const [sortOrder, setSortOrder] = useState('desc'); // 'asc', 'desc'

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    description: '', amount: '', date: format(new Date(), 'yyyy-MM-dd'), category: categories[0], type: 'expense'
  });

  const processedTransactions = useMemo(() => {
    let result = [...transactions];

    // Filter by type
    if (filterType !== 'all') {
      result = result.filter(t => t.type === filterType);
    }

    // Search by description
    if (searchTerm) {
      result = result.filter(t => t.description.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    // Sort
    result.sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'date') {
        comparison = new Date(a.date) - new Date(b.date);
      } else if (sortBy === 'amount') {
        comparison = parseFloat(a.amount) - parseFloat(b.amount);
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [transactions, filterType, searchTerm, sortBy, sortOrder]);

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!formData.description || !formData.amount || !formData.date) return;
    
    addTransaction({
      ...formData,
      amount: parseFloat(formData.amount)
    });
    
    setIsModalOpen(false);
    // Reset form
    setFormData({
      description: '', amount: '', date: format(new Date(), 'yyyy-MM-dd'), category: categories[0], type: 'expense'
    });
  };

  return (
    <div className="fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 className="text-3xl font-bold">Transactions</h1>
        
        {role === 'Admin' && (
          <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
            <Plus size={18} /> Add Transaction
          </button>
        )}
      </div>

      {/* Toolbar */}
      <div className="surface" style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flexGrow: 1, minWidth: '200px' }}>
          <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} className="text-muted" />
          <input 
            type="text" 
            className="input-control" 
            placeholder="Search transactions..." 
            style={{ paddingLeft: '2.5rem' }}
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Filter size={18} className="text-muted" />
          <select className="input-control" style={{ width: '130px' }} value={filterType} onChange={e => setFilterType(e.target.value)}>
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="surface" style={{ padding: 0, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)' }}>
              <th className="font-semibold text-sm text-muted" style={{ padding: '1rem', cursor: 'pointer' }} onClick={() => handleSort('date')}>
                Date {sortBy === 'date' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th className="font-semibold text-sm text-muted" style={{ padding: '1rem' }}>Description</th>
              <th className="font-semibold text-sm text-muted" style={{ padding: '1rem' }}>Category</th>
              <th className="font-semibold text-sm text-muted" style={{ padding: '1rem', cursor: 'pointer' }} onClick={() => handleSort('amount')}>
                Amount {sortBy === 'amount' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              {role === 'Admin' && <th className="font-semibold text-sm text-muted" style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {processedTransactions.length > 0 ? processedTransactions.map(t => (
              <tr key={t.id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background-color 0.2s' }}>
                <td style={{ padding: '1rem' }} className="text-sm">{t.date}</td>
                <td style={{ padding: '1rem' }} className="font-medium">{t.description}</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ padding: '0.25rem 0.5rem', borderRadius: '0.25rem', backgroundColor: 'var(--bg-color)', fontSize: '0.75rem' }}>
                    {t.category}
                  </span>
                </td>
                <td style={{ padding: '1rem', fontWeight: '600', color: t.type === 'income' ? 'var(--success-color)' : 'var(--text-primary)' }}>
                  {t.type === 'income' ? '+' : '-'}${parseFloat(t.amount).toFixed(2)}
                </td>
                {role === 'Admin' && (
                  <td style={{ padding: '1rem', textAlign: 'right' }}>
                    <button className="btn-icon" onClick={() => deleteTransaction(t.id)} aria-label="Delete">
                      <Trash2 size={16} className="text-danger" />
                    </button>
                  </td>
                )}
              </tr>
            )) : (
              <tr>
                <td colSpan={role === 'Admin' ? 5 : 4} style={{ padding: '2rem', textAlign: 'center' }} className="text-muted">
                  No transactions found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add Transaction Modal */}
      {isModalOpen && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div className="surface" style={{ width: '400px', maxWidth: '90%', animation: 'fadeIn 0.2s ease forwards' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 className="text-xl font-bold">Add Transaction</h2>
              <button className="btn-icon" onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleAddSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label className="text-sm font-medium mb-1" style={{ display: 'block' }}>Type</label>
                <select className="input-control" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>
              
              <div>
                <label className="text-sm font-medium mb-1" style={{ display: 'block' }}>Description</label>
                <input type="text" className="input-control" required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="e.g., Groceries" />
              </div>
              
              <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                <div>
                  <label className="text-sm font-medium mb-1" style={{ display: 'block' }}>Amount</label>
                  <input type="number" step="0.01" min="0" className="input-control" required value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} placeholder="0.00" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1" style={{ display: 'block' }}>Date</label>
                  <input type="date" className="input-control" required value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium mb-1" style={{ display: 'block' }}>Category</label>
                <select className="input-control" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                  {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
              
              <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Transaction</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Transactions;

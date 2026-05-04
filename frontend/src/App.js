import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import './App.css';

const API_URL = 'http://localhost:8000';

const CATEGORIES = ['Food', 'Transport', 'Shopping', 'Bills', 'Health', 'Entertainment', 'Salary', 'Freelance', 'Other'];
const COLORS = ['#667eea', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16', '#f97316'];

function App() {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    type: 'expense',
    category: 'Food',
    notes: ''
  });

  useEffect(() => {
    fetchTransactions();
    fetchSummary();
  }, []);

  const fetchTransactions = async () => {
    try {
      const response = await axios.get(`${API_URL}/transactions`);
      setTransactions(response.data);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    }
  };

  const fetchSummary = async () => {
    try {
      const response = await axios.get(`${API_URL}/summary`);
      setSummary(response.data);
    } catch (error) {
      console.error('Error fetching summary:', error);
    }
  };

  const handleAddTransaction = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/transactions`, {
        ...formData,
        amount: parseFloat(formData.amount)
      });
      setFormData({ title: '', amount: '', type: 'expense', category: 'Food', notes: '' });
      setShowForm(false);
      fetchTransactions();
      fetchSummary();
    } catch (error) {
      console.error('Error adding transaction:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/transactions/${id}`);
      fetchTransactions();
      fetchSummary();
    } catch (error) {
      console.error('Error deleting transaction:', error);
    }
  };

  const getPieData = () => {
    if (!summary) return [];
    return Object.entries(summary.by_category).map(([name, value]) => ({
      name,
      value: parseFloat(value.toFixed(2))
    }));
  };

  const getBarData = () => {
    if (!summary) return [];
    return Object.entries(summary.monthly).map(([month, data]) => ({
      month,
      Income: parseFloat(data.income.toFixed(2)),
      Expense: parseFloat(data.expense.toFixed(2))
    })).slice(-6);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1>💸 finflow</h1>
          <p>Personal Finance Tracker</p>
        </div>
        <button className="btn-add" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ Add Transaction'}
        </button>
      </header>

      {showForm && (
        <div className="form-container">
          <form className="form" onSubmit={handleAddTransaction}>
            <h3>New Transaction</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Grocery Shopping"
                  required
                />
              </div>
              <div className="form-group">
                <label>Amount *</label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  placeholder="0.00"
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>
              <div className="form-group">
                <label>Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Notes</label>
              <input
                type="text"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Optional notes..."
              />
            </div>
            <button type="submit" className="btn-submit">Save Transaction</button>
          </form>
        </div>
      )}

      {summary && (
        <div className="summary-cards">
          <div className="summary-card income">
            <div className="card-icon">💰</div>
            <div className="card-info">
              <div className="card-amount">¥{summary.total_income.toLocaleString()}</div>
              <div className="card-label">Total Income</div>
            </div>
          </div>
          <div className="summary-card expense">
            <div className="card-icon">💸</div>
            <div className="card-info">
              <div className="card-amount">¥{summary.total_expense.toLocaleString()}</div>
              <div className="card-label">Total Expenses</div>
            </div>
          </div>
          <div className="summary-card balance">
            <div className="card-icon">🏦</div>
            <div className="card-info">
              <div className="card-amount" style={{ color: summary.balance >= 0 ? '#10b981' : '#ef4444' }}>
                ¥{summary.balance.toLocaleString()}
              </div>
              <div className="card-label">Balance</div>
            </div>
          </div>
          <div className="summary-card transactions">
            <div className="card-icon">📊</div>
            <div className="card-info">
              <div className="card-amount">{transactions.length}</div>
              <div className="card-label">Transactions</div>
            </div>
          </div>
        </div>
      )}

      <div className="tabs">
        <button
          className={`tab ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          📊 Dashboard
        </button>
        <button
          className={`tab ${activeTab === 'transactions' ? 'active' : ''}`}
          onClick={() => setActiveTab('transactions')}
        >
          📋 Transactions
        </button>
      </div>

      {activeTab === 'dashboard' && (
        <div className="dashboard">
          <div className="charts-grid">
            <div className="chart-card">
              <h3>Expenses by Category</h3>
              {getPieData().length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={getPieData()}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {getPieData().map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `¥${value.toLocaleString()}`} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="empty-chart">Add transactions to see chart</div>
              )}
            </div>

            <div className="chart-card">
              <h3>Monthly Overview</h3>
              {getBarData().length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={getBarData()}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => `¥${value.toLocaleString()}`} />
                    <Legend />
                    <Bar dataKey="Income" fill="#10b981" />
                    <Bar dataKey="Expense" fill="#ef4444" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="empty-chart">Add transactions to see chart</div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'transactions' && (
        <div className="transactions-list">
          {transactions.length === 0 ? (
            <div className="empty-state">
              <p>No transactions yet. Add your first one!</p>
            </div>
          ) : (
            transactions.map(transaction => (
              <div key={transaction.id} className={`transaction-item ${transaction.type}`}>
                <div className="transaction-left">
                  <div className="transaction-category">{transaction.category}</div>
                  <div className="transaction-title">{transaction.title}</div>
                  <div className="transaction-date">
                    {new Date(transaction.date).toLocaleDateString()}
                  </div>
                </div>
                <div className="transaction-right">
                  <div className={`transaction-amount ${transaction.type}`}>
                    {transaction.type === 'income' ? '+' : '-'}¥{transaction.amount.toLocaleString()}
                  </div>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(transaction.id)}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default App;
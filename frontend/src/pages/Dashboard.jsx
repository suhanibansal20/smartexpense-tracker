import React, { useEffect, useState, useCallback } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import SummaryCards from '../components/SummaryCards';
import Charts from '../components/Charts';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [expenses, setExpenses] = useState([]);
  const [analytics, setAnalytics] = useState({ categoryBreakdown: [], monthlyTrend: [] });
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    const [expensesRes, analyticsRes] = await Promise.all([
      api.get('/expenses'),
      api.get('/expenses/analytics/summary'),
    ]);
    setExpenses(expensesRes.data);
    setAnalytics(analyticsRes.data);
  }, []);

  useEffect(() => {
    loadData().finally(() => setLoading(false));
  }, [loadData]);

  async function handleAdd(expense) {
    await api.post('/expenses', expense);
    await loadData();
  }

  async function handleDelete(id) {
    await api.delete(`/expenses/${id}`);
    await loadData();
  }

  if (loading) {
    return <div className="dashboard"><p>Loading your ledger…</p></div>;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">SmartExpense</h1>
        <div className="dashboard-user">
          <span>{user?.name}</span>
          <button className="btn-link" onClick={logout}>Log out</button>
        </div>
      </div>

      <SummaryCards expenses={expenses} />
      <Charts categoryBreakdown={analytics.categoryBreakdown} monthlyTrend={analytics.monthlyTrend} />

      <div className="content-row">
        <ExpenseForm onAdd={handleAdd} />
        <ExpenseList expenses={expenses} onDelete={handleDelete} />
      </div>
    </div>
  );
}

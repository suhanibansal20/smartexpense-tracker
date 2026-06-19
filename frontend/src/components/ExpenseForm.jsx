import React, { useState } from 'react';

const CATEGORIES = ['Food', 'Transport', 'Bills', 'Shopping', 'Health', 'Education', 'Entertainment', 'Other'];

const todayISO = () => new Date().toISOString().slice(0, 10);

export default function ExpenseForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [expenseDate, setExpenseDate] = useState(todayISO());
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title || !amount) return;
    setSubmitting(true);
    try {
      await onAdd({ title, amount: Number(amount), category, expenseDate });
      setTitle('');
      setAmount('');
      setCategory('Food');
      setExpenseDate(todayISO());
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="panel expense-form">
      <h3 className="panel-title">Add expense</h3>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="title">What was it for</label>
          <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div className="field">
          <label htmlFor="amount">Amount (₹)</label>
          <input
            id="amount"
            type="number"
            min="0"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="category">Category</label>
          <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="date">Date</label>
          <input
            id="date"
            type="date"
            value={expenseDate}
            onChange={(e) => setExpenseDate(e.target.value)}
            required
          />
        </div>
        <button className="btn-primary" type="submit" disabled={submitting}>
          {submitting ? 'Adding…' : 'Add expense'}
        </button>
      </form>
    </div>
  );
}

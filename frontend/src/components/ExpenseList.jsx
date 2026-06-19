import React from 'react';

const formatINR = (value) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value || 0);

export default function ExpenseList({ expenses, onDelete }) {
  return (
    <div className="panel">
      <h3 className="panel-title">All expenses</h3>
      {expenses.length === 0 ? (
        <p className="empty-state">Nothing logged yet — add your first expense on the left.</p>
      ) : (
        <table className="expense-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Title</th>
              <th>Category</th>
              <th style={{ textAlign: 'right' }}>Amount</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((e) => (
              <tr key={e.id}>
                <td>{new Date(e.expense_date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}</td>
                <td>{e.title}</td>
                <td><span className="category-tag">{e.category}</span></td>
                <td className="amount-cell">{formatINR(e.amount)}</td>
                <td>
                  <button className="row-delete" onClick={() => onDelete(e.id)}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

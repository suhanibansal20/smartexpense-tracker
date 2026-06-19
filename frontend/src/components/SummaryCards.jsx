import React from 'react';

const formatINR = (value) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value || 0);

export default function SummaryCards({ expenses }) {
  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  const now = new Date();
  const thisMonth = expenses.filter((e) => {
    const d = new Date(e.expense_date);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });
  const thisMonthTotal = thisMonth.reduce((sum, e) => sum + Number(e.amount), 0);

  const avgPerEntry = expenses.length ? total / expenses.length : 0;

  return (
    <div className="summary-row">
      <div className="summary-card">
        <p className="summary-label">Total tracked</p>
        <p className="summary-value">{formatINR(total)}</p>
      </div>
      <div className="summary-card">
        <p className="summary-label">This month</p>
        <p className="summary-value">{formatINR(thisMonthTotal)}</p>
      </div>
      <div className="summary-card">
        <p className="summary-label">Average per entry</p>
        <p className="summary-value">{formatINR(avgPerEntry)}</p>
      </div>
    </div>
  );
}

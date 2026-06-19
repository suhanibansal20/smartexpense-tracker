import React from 'react';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid,
} from 'recharts';

// Gold-to-ink gradient of slices so the chart stays inside the page's
// own palette instead of defaulting to recharts' rainbow palette.
const SLICE_COLORS = ['#1C2A40', '#B8862F', '#4A5870', '#2F6B4F', '#A8432F', '#7A8B6F', '#8C6A2F', '#3E4C66'];

export default function Charts({ categoryBreakdown, monthlyTrend }) {
  return (
    <div className="panel-row">
      <div className="panel">
        <h3 className="panel-title">Monthly trend</h3>
        {monthlyTrend.length === 0 ? (
          <p className="empty-state">Add a few expenses to see your trend line.</p>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={monthlyTrend}>
              <CartesianGrid stroke="#DCE0D4" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#4A5870' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#4A5870' }} axisLine={false} tickLine={false} />
              <Tooltip
                formatter={(value) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Spent']}
                contentStyle={{ fontSize: 12, borderRadius: 8, borderColor: '#DCE0D4' }}
              />
              <Line type="monotone" dataKey="total" stroke="#B8862F" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="panel">
        <h3 className="panel-title">By category</h3>
        {categoryBreakdown.length === 0 ? (
          <p className="empty-state">No category data yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={categoryBreakdown}
                dataKey="total"
                nameKey="category"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={2}
              >
                {categoryBreakdown.map((_, i) => (
                  <Cell key={i} fill={SLICE_COLORS[i % SLICE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

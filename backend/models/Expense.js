const pool = require('../config/db');

const Expense = {
  async findAllByUser(userId) {
    const [rows] = await pool.query(
      'SELECT * FROM expenses WHERE user_id = ? ORDER BY expense_date DESC, id DESC',
      [userId]
    );
    return rows;
  },

  async create({ userId, title, amount, category, expenseDate, notes }) {
    const [result] = await pool.query(
      `INSERT INTO expenses (user_id, title, amount, category, expense_date, notes)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [userId, title, amount, category, expenseDate, notes || null]
    );
    return { id: result.insertId };
  },

  async update(id, userId, fields) {
    const { title, amount, category, expenseDate, notes } = fields;
    await pool.query(
      `UPDATE expenses
       SET title = ?, amount = ?, category = ?, expense_date = ?, notes = ?
       WHERE id = ? AND user_id = ?`,
      [title, amount, category, expenseDate, notes || null, id, userId]
    );
  },

  async remove(id, userId) {
    await pool.query('DELETE FROM expenses WHERE id = ? AND user_id = ?', [id, userId]);
  },

  // Powers the "category-wise breakdown" part of the dashboard.
  async categoryBreakdown(userId) {
    const [rows] = await pool.query(
      `SELECT category, SUM(amount) AS total
       FROM expenses
       WHERE user_id = ?
       GROUP BY category
       ORDER BY total DESC`,
      [userId]
    );
    return rows;
  },

  // Powers the "monthly comparison" / trend line on the dashboard.
  async monthlyTrend(userId) {
    const [rows] = await pool.query(
      `SELECT DATE_FORMAT(expense_date, '%Y-%m') AS month, SUM(amount) AS total
       FROM expenses
       WHERE user_id = ?
       GROUP BY month
       ORDER BY month ASC`,
      [userId]
    );
    return rows;
  },
};

module.exports = Expense;

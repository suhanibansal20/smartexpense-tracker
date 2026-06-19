const express = require('express');
const Expense = require('../models/Expense');
const requireAuth = require('../middleware/auth');

const router = express.Router();

// Every route below requires a valid JWT — req.user is set by requireAuth.
router.use(requireAuth);

// GET /api/expenses
router.get('/', async (req, res) => {
  try {
    const expenses = await Expense.findAllByUser(req.user.id);
    res.json(expenses);
  } catch (err) {
    console.error('Fetch expenses error:', err.message);
    res.status(500).json({ message: 'Could not fetch expenses' });
  }
});

// POST /api/expenses
router.post('/', async (req, res) => {
  try {
    const { title, amount, category, expenseDate, notes } = req.body;

    if (!title || !amount || !category || !expenseDate) {
      return res.status(400).json({ message: 'Title, amount, category, and date are required' });
    }

    const created = await Expense.create({
      userId: req.user.id,
      title,
      amount,
      category,
      expenseDate,
      notes,
    });

    res.status(201).json(created);
  } catch (err) {
    console.error('Create expense error:', err.message);
    res.status(500).json({ message: 'Could not save the expense' });
  }
});

// PUT /api/expenses/:id
router.put('/:id', async (req, res) => {
  try {
    await Expense.update(req.params.id, req.user.id, req.body);
    res.json({ message: 'Expense updated' });
  } catch (err) {
    console.error('Update expense error:', err.message);
    res.status(500).json({ message: 'Could not update the expense' });
  }
});

// DELETE /api/expenses/:id
router.delete('/:id', async (req, res) => {
  try {
    await Expense.remove(req.params.id, req.user.id);
    res.json({ message: 'Expense deleted' });
  } catch (err) {
    console.error('Delete expense error:', err.message);
    res.status(500).json({ message: 'Could not delete the expense' });
  }
});

// GET /api/expenses/analytics/summary
// Returns everything the dashboard charts need in one call.
router.get('/analytics/summary', async (req, res) => {
  try {
    const [categoryBreakdown, monthlyTrend] = await Promise.all([
      Expense.categoryBreakdown(req.user.id),
      Expense.monthlyTrend(req.user.id),
    ]);

    res.json({ categoryBreakdown, monthlyTrend });
  } catch (err) {
    console.error('Analytics error:', err.message);
    res.status(500).json({ message: 'Could not load analytics' });
  }
});

module.exports = router;

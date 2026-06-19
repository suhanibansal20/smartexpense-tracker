const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const expenseRoutes = require('./routes/expenses');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'SmartExpense API is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/expenses', expenseRoutes);

// Catch-all error handler so unexpected errors don't crash the server silently.
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ message: 'Unexpected server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`SmartExpense backend running on http://localhost:${PORT}`);
});

# SmartExpense Tracker

A full-stack expense management app with secure JWT authentication, a normalized MySQL schema, and a live in-app analytics dashboard for spending trends, monthly comparisons, and category-wise breakdowns.

## Tech Stack

- **Frontend:** React (Vite), React Router, Recharts, Axios
- **Backend:** Node.js, Express, JWT authentication, bcrypt password hashing
- **Database:** MySQL (normalized schema, connection pooling for concurrent users)

## Features

- Register / log in with hashed passwords and JWT-based sessions
- Add, view, and delete expenses with category and date tagging
- Auto-calculated summary cards: total tracked, this month's spend, average per entry
- Live charts: monthly spending trend (line chart) and category-wise breakdown (pie chart)
- All amounts displayed in INR

## Project Structure

```
smartexpense-tracker/
├── backend/          Express API, MySQL models, JWT middleware
└── frontend/          React app (Vite)
```

## Running It Locally

### 1. Set up the database

Install MySQL if you don't already have it, then run:

```bash
mysql -u root -p < backend/schema.sql
```

This creates the `smartexpense` database with `users` and `expenses` tables.

### 2. Start the backend

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and fill in your MySQL password and a random string for `JWT_SECRET`. Then:

```bash
npm run dev
```

The API runs on `http://localhost:5000`. Visit `http://localhost:5000/api/health` to confirm it's up.

### 3. Start the frontend

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:5173`, register an account, and start adding expenses.

## On the Power BI Integration

The original scope called for Power BI dashboards. For a portfolio project, the analytics are built directly into the web app (the charts you see on the dashboard) so anyone can open the live demo in a browser and interact with real data immediately, without needing Power BI Desktop installed — this tends to demo better in interviews.

If you want the literal Power BI piece too: export the `expenses` table (`SELECT * FROM expenses;` → export as CSV, or connect Power BI Desktop directly to your MySQL database using the built-in MySQL connector), then build a report with a stacked column chart (category vs. month) and a card visual for total spend. That .pbix file can be linked from this README as an additional deliverable.

## Notes

- Passwords are hashed with bcrypt before being stored — never stored in plain text.
- All expense routes are protected by JWT middleware; a user can only ever see or modify their own data.
- The `.env` file is git-ignored on purpose — never commit real credentials.

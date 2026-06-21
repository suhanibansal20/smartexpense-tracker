const mysql = require('mysql2/promise');
require('dotenv').config();

// A connection pool is reused across requests instead of opening a fresh
// connection every time, which is what lets this handle concurrent users.
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
    decimalNumbers: true,
});

module.exports = pool;

import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

// Create a connection pool (more efficient than single connections)
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// Test connection on startup
pool.query("SELECT NOW()", (err, res) => {
  if (err) {
    console.error("Database Connection Failed:", err.stack);
  } else {
    console.log("PostgreSQL Connected Successfully");
  }
});

// Export named functions
export const query = (text, params) => pool.query(text, params);
export { pool };

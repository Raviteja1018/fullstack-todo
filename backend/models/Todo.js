// backend/models/Todo.js
require("dotenv").config();                // Load environment variables first
const mysql = require("mysql2/promise");

// Create a connection pool using environment variables
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "todo_db",
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Fetch all todos
async function getTodos() {
  const [rows] = await pool.query("SELECT * FROM todos");
  return rows;
}

// Fetch a single todo by ID
async function getTodoById(id) {
  const [rows] = await pool.query("SELECT * FROM todos WHERE id = ?", [id]);
  return rows[0];
}

// Add a new todo
async function addTodo(title) {
  const [result] = await pool.query(
    "INSERT INTO todos (title) VALUES (?)",
    [title]
  );
  return { id: result.insertId, title, completed: false };
}

// Toggle todo completion
async function toggleTodo(id) {
  const [result] = await pool.query(
    "UPDATE todos SET completed = NOT completed WHERE id = ?",
    [id]
  );
  return result;
}

// Delete a todo
async function deleteTodo(id) {
  const [result] = await pool.query("DELETE FROM todos WHERE id = ?", [id]);
  return result;
}

module.exports = {
  getTodos,
  getTodoById,
  addTodo,
  toggleTodo,
  deleteTodo,
  pool, // export pool to test DB connection separately
};

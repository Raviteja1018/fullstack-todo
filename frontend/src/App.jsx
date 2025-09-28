// src/App.jsx
import React, { useState, useEffect } from "react";
import { getTodos, addTodo, toggleTodo, deleteTodo } from "./api";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

export default function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await getTodos();
      setTodos(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddTodo = async (title) => {
    try {
      const response = await addTodo(title);
      setTodos([...todos, response.data]);
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleTodo = async (id) => {
    try {
      await toggleTodo(id);
      setTodos(
        todos.map((todo) =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      await deleteTodo(id);
      setTodos(todos.filter((todo) => todo.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="app-container">
      <h1 className="app-heading">SlayTasks</h1>
      <TodoForm addTodo={handleAddTodo} />
      <TodoList todos={todos} toggleTodo={handleToggleTodo} deleteTodo={handleDeleteTodo} />
    </div>
  );
}

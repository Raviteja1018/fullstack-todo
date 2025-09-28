import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function TodoList({ todos, toggleTodo, deleteTodo }) {
  return (
    <ul>
      <AnimatePresence>
        {todos.map((todo) => (
          <motion.li
            key={todo.id}
            layout
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ duration: 0.3 }}
            className={todo.completed ? "completed" : ""}
          >
            <span onClick={() => toggleTodo(todo.id)}>{todo.title}</span>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

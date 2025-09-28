const express = require('express');
const router = express.Router();
const { getTodos, addTodo, toggleTodo, deleteTodo } = require('../models/Todo');

router.get('/', async (req, res) => {
  const todos = await getTodos();
  res.json(todos);
});

router.post('/', async (req, res) => {
  const { title } = req.body;
  const todo = await addTodo(title);
  res.json(todo);
});

router.put('/:id/toggle', async (req, res) => {
  const todo = await toggleTodo(req.params.id);
  res.json(todo);
});

router.delete('/:id', async (req, res) => {
  await deleteTodo(req.params.id);
  res.json({ success: true });
});

module.exports = router;

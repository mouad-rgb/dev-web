const express = require('express');
const Todo = require('../models/Todo');
const auth = require('../middleware/auth');

const router = express.Router();

// GET /api/todos : my tasks
router.get('/', auth, async (req, res) => {
  const todos = await Todo.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(todos);
});

// POST /api/todos : add a task
router.post('/', auth, async (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ message: 'Titre obligatoire' });
  const todo = await Todo.create({ title, user: req.user.id });
  res.status(201).json(todo);
});

// DELETE /api/todos/:id : delete my task
router.delete('/:id', auth, async (req, res) => {
  const todo = await Todo.findOneAndDelete({ _id: req.params.id, user: req.user.id });
  if (!todo) return res.status(404).json({ message: 'Tâche introuvable' });
  res.json({ message: 'Tâche supprimée' });
});

module.exports = router;
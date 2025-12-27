const express = require('express');
const router = express.Router();

let tasks = [];
let id = 1;

// Create task
router.post('/', (req, res) => {
  const task = { id: id++, title: req.body.title };
  tasks.push(task);
  res.status(201).json(task);
});

// Get all tasks
router.get('/', (req, res) => {
  res.json(tasks);
});

// Update task
router.put('/:id', (req, res) => {
  const task = tasks.find(t => t.id == req.params.id);
  if (!task) return res.status(404).json({ message: 'Task not found' });

  task.title = req.body.title;
  res.json(task);
});

// Delete task
router.delete('/:id', (req, res) => {
  tasks = tasks.filter(t => t.id != req.params.id);
  res.json({ message: 'Task deleted' });
});

module.exports = router;

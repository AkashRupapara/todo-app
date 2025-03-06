const express = require('express');
const cors = require('cors');
const app = express();
const port = 5001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage for todos
let todos = [
  { id: 1, title: 'Learn React' },
  { id: 2, title: 'Learn Node.js' },
  { id: 3, title: 'Build a Todo App' },
];

// Get all todos
app.get('/todos', (req, res) => {
  res.json(todos);
});

// Add a new todo
app.post('/todos', (req, res) => {
  const newTodo = {
    id: Date.now(),
    title: req.body.title,
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// Delete a todo by ID
app.delete('/todos/:id', (req, res) => {
  const { id } = req.params;
  todos = todos.filter((todo) => todo.id != id);
  res.status(200).json({ message: 'Todo deleted' });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

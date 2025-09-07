const express = require('express');
const cors = require('cors');
const app = express();
const port = 3001;

// Middleware para permitir requests de outros domínios (do frontend)
app.use(cors());

// Middleware para entender JSON no body das requests
app.use(express.json());

// Dados in-memory (simulando um banco de dados por enquanto)
let tasks = [
  { id: 1, title: 'Aprender React Native', completed: false },
  { id: 2, title: 'Comprar leite', completed: true },
];

// ROTA GET: Buscar todas as tarefas
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// ROTA POST: Adicionar uma nova tarefa
app.post('/tasks', (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    completed: false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// ROTA PUT: Atualizar uma tarefa (ex.: marcar como concluída)
app.put('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(task => task.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Tarefa não encontrada' });
  }

  tasks[taskIndex] = { ...tasks[taskIndex], ...req.body };
  res.json(tasks[taskIndex]);
});

// ROTA DELETE: Remover uma tarefa
app.delete('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(task => task.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Tarefa não encontrada' });
  }

  tasks.splice(taskIndex, 1);
  res.status(204).send();
});

// Inicia o servidor
app.listen(port, () => {
  console.log(`✅ Servidor backend rodando em http://localhost:${port}`);
});
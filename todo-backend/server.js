require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let useInMemory = false;
let tasksMemory = []; // In-memory store

// Connect to MongoDB with Fallback
mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 })
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => {
    console.error('❌ MongoDB Connection Failed (Network/DNS Error). Switching to Offline Mode.');
    useInMemory = true;
  });

const taskSchema = new mongoose.Schema({
  text: { type: String, required: true },
  completed: { type: Boolean, default: false },
  priority: { type: String, enum: ['low', 'normal', 'high'], default: 'normal' },
  deadline: { type: Date },
  createdAt: { type: Date, default: Date.now }
});
const Task = mongoose.model('Task', taskSchema);

// --- Routes ---

app.get('/tasks', async (req, res) => {
  if (useInMemory) {
    return res.json(tasksMemory.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
  }
  const tasks = await Task.find().sort({ createdAt: -1 });
  res.json(tasks);
});

app.post('/tasks', async (req, res) => {
  try {
    if (useInMemory) {
      const newTask = {
        _id: Date.now().toString(),
        ...req.body,
        createdAt: new Date()
      };
      tasksMemory.push(newTask);
      return res.json(newTask);
    }
    const newTask = new Task(req.body);
    await newTask.save();
    res.json(newTask);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/tasks/:id', async (req, res) => {
  try {
    if (useInMemory) {
      const index = tasksMemory.findIndex(t => t._id === req.params.id);
      if (index === -1) return res.status(404).json({ error: "Task not found" });
      tasksMemory[index] = { ...tasksMemory[index], ...req.body };
      return res.json(tasksMemory[index]);
    }
    const updated = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/tasks/:id', async (req, res) => {
  try {
    if (useInMemory) {
      tasksMemory = tasksMemory.filter(t => t._id !== req.params.id);
      return res.json({ success: true });
    }
    await Task.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`ℹ️  Offline Mode Available: If MongoDB fails, data will be saved in memory.`);
});

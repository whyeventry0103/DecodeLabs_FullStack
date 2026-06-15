const crypto = require('crypto');
const storage = require('../utils/storage');

const getAllTasks = async (req, res, next) => {
  try {
    const tasks = await storage.readTasks();
    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

const getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const tasks = await storage.readTasks();
    const task = tasks.find(t => t.id === id);

    if (!task) {
      const error = new Error('Task not found');
      error.status = 404;
      throw error;
    }

    res.json(task);
  } catch (error) {
    next(error);
  }
};

const createTask = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    const tasks = await storage.readTasks();

    const newTask = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description ? description.trim() : '',
      completed: false,
      createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    await storage.writeTasks(tasks);

    res.status(201).json(newTask);
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, completed } = req.body;
    const tasks = await storage.readTasks();
    
    const taskIndex = tasks.findIndex(t => t.id === id);
    if (taskIndex === -1) {
      const error = new Error('Task not found');
      error.status = 404;
      throw error;
    }

    const updatedTask = {
      ...tasks[taskIndex],
      title: title.trim(),
      description: description !== undefined ? description.trim() : tasks[taskIndex].description,
      completed: completed !== undefined ? completed : tasks[taskIndex].completed
    };

    tasks[taskIndex] = updatedTask;
    await storage.writeTasks(tasks);

    res.json(updatedTask);
  } catch (error) {
    next(error);
  }
};

const toggleTaskStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const tasks = await storage.readTasks();
    
    const taskIndex = tasks.findIndex(t => t.id === id);
    if (taskIndex === -1) {
      const error = new Error('Task not found');
      error.status = 404;
      throw error;
    }

    tasks[taskIndex].completed = !tasks[taskIndex].completed;
    await storage.writeTasks(tasks);

    res.json(tasks[taskIndex]);
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const tasks = await storage.readTasks();
    
    const initialLength = tasks.length;
    const filteredTasks = tasks.filter(t => t.id !== id);

    if (filteredTasks.length === initialLength) {
      const error = new Error('Task not found');
      error.status = 404;
      throw error;
    }

    await storage.writeTasks(filteredTasks);
    res.status(200).json({ message: 'Task deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  toggleTaskStatus,
  deleteTask
};

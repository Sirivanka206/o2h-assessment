import Task from '../models/Task.js';
import {
  getTasksFallback,
  countTasksFallback,
  countAllTasksFallback,
  countStatusTasksFallback,
  createTaskFallback,
  updateTaskFallback,
  deleteTaskFallback,
} from '../repositories/fallbackStore.js';

export const getTasks = async (req, res) => {
  const {
    search = '',
    status = 'All',
    sort = 'created_at',
    order = 'desc',
    page = '1',
    limit = '10',
  } = req.query;

  const filters = {};
  if (search.trim()) {
    filters.$or = [
      { title: { $regex: search.trim(), $options: 'i' } },
      { description: { $regex: search.trim(), $options: 'i' } },
    ];
  }

  if (status && status !== 'All') {
    filters.status = status;
  }

  const pageNumber = Math.max(1, parseInt(page, 10) || 1);
  const limitNumber = Math.max(1, parseInt(limit, 10) || 10);
  const skip = (pageNumber - 1) * limitNumber;
  const sortField = sort === 'created_at' ? 'created_at' : 'created_at';
  const sortOrder = order === 'asc' ? 1 : -1;

  try {
    const total = await Task.countDocuments(filters);
    const tasks = await Task.find(filters)
      .sort({ [sortField]: sortOrder })
      .skip(skip)
      .limit(limitNumber);

    const stats = {
      total: await Task.countDocuments(),
      pending: await Task.countDocuments({ status: 'Pending' }),
      completed: await Task.countDocuments({ status: 'Completed' }),
    };

    res.json({
      data: tasks,
      pagination: {
        total,
        page: pageNumber,
        limit: limitNumber,
        totalPages: Math.ceil(total / limitNumber),
      },
      stats,
    });
  } catch (error) {
    if (error.name === 'MongoNetworkError' || error.message.includes('ECONNREFUSED')) {
      const total = countTasksFallback({ search, status });
      const tasks = getTasksFallback({ search, status, sortOrder, skip, limit: limitNumber });
      const stats = {
        total: countAllTasksFallback(),
        pending: countStatusTasksFallback('Pending'),
        completed: countStatusTasksFallback('Completed'),
      };
      return res.json({
        data: tasks,
        pagination: {
          total,
          page: pageNumber,
          limit: limitNumber,
          totalPages: Math.ceil(total / limitNumber),
        },
        stats,
      });
    }
    res.status(500).json({ message: 'Unable to fetch tasks' });
  }
};

export const createTask = async (req, res) => {
  const { title, description, status } = req.body;

  if (!title || title.trim().length === 0) {
    return res.status(400).json({ message: 'Title is required' });
  }

  if (!description || description.trim().length < 20) {
    return res.status(400).json({ message: 'Description must be at least 20 characters' });
  }

  try {
    const newTask = await Task.create({ title, description, status });
    res.status(201).json(newTask);
  } catch (error) {
    if (error.name === 'MongoNetworkError' || error.message.includes('ECONNREFUSED')) {
      const newTask = createTaskFallback({ title, description, status });
      return res.status(201).json(newTask);
    }
    res.status(500).json({ message: 'Unable to create task' });
  }
};

export const updateTask = async (req, res) => {
  const { status } = req.body;
  const { id } = req.params;

  if (!['Pending', 'In Progress', 'Completed'].includes(status)) {
    return res.status(400).json({ message: 'Invalid status' });
  }

  try {
    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json(updatedTask);
  } catch (error) {
    if (error.name === 'MongoNetworkError' || error.message.includes('ECONNREFUSED')) {
      const updatedTask = updateTaskFallback(id, { status });
      if (!updatedTask) {
        return res.status(404).json({ message: 'Task not found' });
      }
      return res.json(updatedTask);
    }
    res.status(500).json({ message: 'Unable to update task' });
  }
};

export const deleteTask = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedTask = await Task.findByIdAndDelete(id);
    if (!deletedTask) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.json({ message: 'Task deleted' });
  } catch (error) {
    if (error.name === 'MongoNetworkError' || error.message.includes('ECONNREFUSED')) {
      const deleted = deleteTaskFallback(id);
      if (!deleted) {
        return res.status(404).json({ message: 'Task not found' });
      }
      return res.json({ message: 'Task deleted' });
    }
    res.status(500).json({ message: 'Unable to delete task' });
  }
};

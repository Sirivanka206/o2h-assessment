import axios from 'axios';
import { getAuthHeaders } from './authService.js';

const api = axios.create({
  baseURL: 'http://localhost:5000',
  headers: { 'Content-Type': 'application/json' },
});

const authConfig = () => ({ headers: getAuthHeaders() });

export const fetchTasks = (params = {}) =>
  api.get('/tasks', { params, ...authConfig() });
export const createTask = (task) => api.post('/tasks', task, authConfig());
export const updateTaskStatus = (id, status) =>
  api.put(`/tasks/${id}`, { status }, authConfig());
export const deleteTask = (id) => api.delete(`/tasks/${id}`, authConfig());

import axios from 'axios';

const authApi = axios.create({
  baseURL: 'http://localhost:5000/auth',
  headers: { 'Content-Type': 'application/json' },
});

export const loginUser = (credentials) => authApi.post('/login', credentials);
export const registerUser = (credentials) => authApi.post('/register', credentials);

export const getAuthHeaders = () => {
  const token = window.localStorage.getItem('taskmanager_token');
  if (!token) return {};
  return { Authorization: `Bearer ${token}` };
};

export const saveAuthToken = (token) => {
  window.localStorage.setItem('taskmanager_token', token);
};

export const clearAuthToken = () => {
  window.localStorage.removeItem('taskmanager_token');
};

export const isAuthenticated = () => !!window.localStorage.getItem('taskmanager_token');

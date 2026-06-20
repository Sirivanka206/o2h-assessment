const fallbackTasks = [];
const fallbackUsers = [];

const makeId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

const matchTaskFilter = (task, { search = '', status = 'All' }) => {
  let matches = true;
  if (search && search.trim()) {
    const term = search.trim().toLowerCase();
    matches = task.title.toLowerCase().includes(term) || task.description.toLowerCase().includes(term);
  }
  if (matches && status && status !== 'All') {
    matches = task.status === status;
  }
  return matches;
};

export const getTasksFallback = ({ search = '', status = 'All', sortOrder = -1, skip = 0, limit = 10 }) => {
  const filtered = fallbackTasks.filter((task) => matchTaskFilter(task, { search, status }));
  const sorted = filtered.sort((a, b) => {
    const aValue = a.created_at.getTime ? a.created_at.getTime() : new Date(a.created_at).getTime();
    const bValue = b.created_at.getTime ? b.created_at.getTime() : new Date(b.created_at).getTime();
    return sortOrder * (aValue - bValue);
  });
  return sorted.slice(skip, skip + limit);
};

export const countTasksFallback = ({ search = '', status = 'All' } = {}) => {
  return fallbackTasks.filter((task) => matchTaskFilter(task, { search, status })).length;
};

export const countAllTasksFallback = () => fallbackTasks.length;

export const countStatusTasksFallback = (status) => fallbackTasks.filter((task) => task.status === status).length;

export const createTaskFallback = ({ title, description, status = 'Pending' }) => {
  const now = new Date();
  const newTask = {
    _id: makeId(),
    title: title.trim(),
    description: description.trim(),
    status,
    created_at: now,
    updated_at: now,
  };
  fallbackTasks.push(newTask);
  return newTask;
};

export const updateTaskFallback = (id, update) => {
  const task = fallbackTasks.find((item) => item._id === id);
  if (!task) return null;
  if (update.status) {
    task.status = update.status;
  }
  task.updated_at = new Date();
  return task;
};

export const deleteTaskFallback = (id) => {
  const index = fallbackTasks.findIndex((item) => item._id === id);
  if (index === -1) return false;
  fallbackTasks.splice(index, 1);
  return true;
};

export const findUserByEmailFallback = (email) => {
  return fallbackUsers.find((user) => user.email === email.toLowerCase().trim());
};

export const createUserFallback = ({ email, password }) => {
  const newUser = {
    _id: makeId(),
    email: email.toLowerCase().trim(),
    password,
    createdAt: new Date(),
  };
  fallbackUsers.push(newUser);
  return newUser;
};

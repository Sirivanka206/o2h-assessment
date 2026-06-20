import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TaskFilter from '../components/TaskFilter.jsx';
import DashboardStats from '../components/DashboardStats.jsx';
import Pagination from '../components/Pagination.jsx';
import TaskTable from '../components/TaskTable.jsx';
import { fetchTasks, deleteTask, updateTaskStatus } from '../services/taskService.js';
import { isAuthenticated } from '../services/authService.js';

const FILTERS = [
  { key: 'All', label: 'All' },
  { key: 'Pending', label: 'Pending' },
  { key: 'In Progress', label: 'In Progress' },
  { key: 'Completed', label: 'Completed' },
];

const SORT_OPTIONS = [
  { value: 'created_at', label: 'Created Date' },
];

function DashboardPage() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchText, setSearchText] = useState('');
  const [sortField] = useState('created_at');
  const [sortOrder, setSortOrder] = useState('desc');
  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [pagination, setPagination] = useState({ total: 0, totalPages: 1 });
  const [stats, setStats] = useState({ total: 0, pending: 0, completed: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/login');
      return;
    }

    loadTasks();
  }, [searchText, statusFilter, sortOrder, page]);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const response = await fetchTasks({
        search: searchText,
        status: statusFilter,
        sort: sortField,
        order: sortOrder,
        page,
        limit,
      });
      setTasks(response.data.data);
      setPagination(response.data.pagination);
      setStats(response.data.stats);
    } catch (err) {
      setError('Failed to load tasks.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, [searchText, statusFilter, sortOrder, page]);

  const handleComplete = async (task) => {
    try {
      const updated = await updateTaskStatus(task._id, 'Completed');
      setTasks((prev) => prev.map((item) => item._id === task._id ? updated.data : item));
      loadTasks();
    } catch (err) {
      setError('Unable to update task status.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      loadTasks();
    } catch (err) {
      setError('Failed to delete task.');
    }
  };

  return (
    <section className="dashboard-page">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Manage project tasks and track status.</p>
        </div>
      </div>

      <DashboardStats stats={stats} />

      <div className="dashboard-actions">
        <input
          type="search"
          className="search-input"
          placeholder="Search tasks..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <TaskFilter filters={FILTERS} selectedFilter={statusFilter} onChange={setStatusFilter} />
        <div className="sort-row">
          <label>
            Sort by
            <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
              <option value="desc">Newest first</option>
              <option value="asc">Oldest first</option>
            </select>
          </label>
        </div>
      </div>

      {loading && (
        <div className="status-message loading-row">
          <span className="spinner" /> Loading tasks...
        </div>
      )}

      {error && <div className="status-message error">{error}</div>}

      {!loading && tasks.length === 0 && (
        <div className="empty-state">
          <h2>No tasks found</h2>
          <p>Create a task to start managing your project work.</p>
        </div>
      )}

      {!loading && tasks.length > 0 && (
        <>
          <TaskTable tasks={tasks} onComplete={handleComplete} onDelete={handleDelete} />
          <Pagination page={pagination.page} totalPages={pagination.totalPages} onPageChange={setPage} />
        </>
      )}
    </section>
  );
}

export default DashboardPage;

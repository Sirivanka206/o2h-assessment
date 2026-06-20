import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TaskForm from '../components/TaskForm.jsx';
import { createTask } from '../services/taskService.js';
import { isAuthenticated } from '../services/authService.js';

function AddTaskPage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Pending');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/login');
    }
  }, []);

  const submitTask = async (event) => {
    event.preventDefault();
    setError('');

    if (!title.trim()) {
      return setError('Task title is required.');
    }
    if (description.trim().length < 20) {
      return setError('Description must be at least 20 characters.');
    }

    try {
      setSaving(true);
      await createTask({ title, description, status });
      navigate('/');
    } catch (err) {
      setError('Unable to create task.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="add-task-page">
      <div className="page-header">
        <div>
          <h1>Add Task</h1>
          <p>Create a new project task with status and details.</p>
        </div>
      </div>

      <TaskForm
        title={title}
        description={description}
        status={status}
        error={error}
        saving={saving}
        onTitleChange={setTitle}
        onDescriptionChange={setDescription}
        onStatusChange={setStatus}
        onSubmit={submitTask}
      />
    </section>
  );
}

export default AddTaskPage;

function TaskTable({ tasks, onComplete, onDelete }) {
  const getStatusBadge = (status) => {
    const statusMap = {
      'Pending': { class: 'status-pending', icon: '⏳' },
      'In Progress': { class: 'status-in-progress', icon: '🔄' },
      'Completed': { class: 'status-completed', icon: '✅' }
    };
    const badge = statusMap[status] || { class: 'status-pending', icon: '⏳' };
    return <span className={`status-badge ${badge.class}`}>{badge.icon} {status}</span>;
  };

  return (
    <div className="task-table-wrapper">
      <table className="task-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Status</th>
            <th>Created Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task._id}>
              <td><strong>{task.title}</strong></td>
              <td>{task.description}</td>
              <td>{getStatusBadge(task.status)}</td>
              <td>{new Date(task.created_at).toLocaleDateString()}</td>
              <td className="task-row-actions">
                <button
                  className="btn-small btn-complete"
                  onClick={() => onComplete(task)}
                  disabled={task.status === 'Completed'}
                  title={task.status === 'Completed' ? 'Task already completed' : 'Mark as complete'}
                >
                  {task.status === 'Completed' ? '✅ Done' : '✓ Complete'}
                </button>
                <button 
                  className="btn-small btn-delete" 
                  onClick={() => onDelete(task._id)}
                  title="Delete task"
                >
                  🗑️ Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TaskTable;

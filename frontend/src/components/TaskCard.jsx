function TaskCard({ task, onComplete, onDelete }) {
  return (
    <div className="task-card">
      <div className="task-header">
        <h2>{task.title}</h2>
        <span className={`badge ${task.status.toLowerCase().replace(' ', '-')}`}>
          {task.status}
        </span>
      </div>
      <p>{task.description}</p>
      <div className="task-footer">
        <span>Created: {new Date(task.created_at).toLocaleDateString()}</span>
        <div className="task-actions">
          <button onClick={() => onComplete(task)} disabled={task.status === 'Completed'}>
            Complete
          </button>
          <button className="danger" onClick={() => onDelete(task._id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;

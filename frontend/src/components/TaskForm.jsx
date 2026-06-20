function TaskForm({ title, description, status, error, saving, onTitleChange, onDescriptionChange, onStatusChange, onSubmit }) {
  return (
    <form className="task-form" onSubmit={onSubmit}>
      {error && <div className="status-message error" style={{background: '#fee2e2', border: '2px solid #ef4444', color: '#991b1b', padding: '12px', borderRadius: '8px', marginBottom: '20px', fontWeight: 500}}>❌ {error}</div>}
      
      <div className="form-group">
        <label>🎯 Task Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="Enter task title"
        />
      </div>

      <div className="form-group">
        <label>📝 Description</label>
        <textarea
          value={description}
          onChange={(e) => onDescriptionChange(e.target.value)}
          placeholder="Describe the task with at least 20 characters"
        />
      </div>

      <div className="form-group">
        <label>🎨 Status</label>
        <select value={status} onChange={(e) => onStatusChange(e.target.value)}>
          <option value="Pending">⏳ Pending</option>
          <option value="In Progress">🔄 In Progress</option>
          <option value="Completed">✅ Completed</option>
        </select>
      </div>

      <button type="submit" disabled={saving} className="btn-submit">
        {saving ? '⏳ Creating...' : '➕ Create Task'}
      </button>
    </form>
  );
}

export default TaskForm;

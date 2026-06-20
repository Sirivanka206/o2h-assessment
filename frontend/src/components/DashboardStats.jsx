function DashboardStats({ stats }) {
  return (
    <div className="dashboard-stats">
      <div className="stat-card" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
        <div className="stat-label">📊 Total Tasks</div>
        <div className="stat-number">{stats.total}</div>
      </div>
      <div className="stat-card" style={{background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'}}>
        <div className="stat-label">⏳ Pending Tasks</div>
        <div className="stat-number">{stats.pending}</div>
      </div>
      <div className="stat-card" style={{background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'}}>
        <div className="stat-label">✅ Completed Tasks</div>
        <div className="stat-number">{stats.completed}</div>
      </div>
    </div>
  );
}

export default DashboardStats;

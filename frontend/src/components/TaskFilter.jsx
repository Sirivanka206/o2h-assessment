function TaskFilter({ filters, selectedFilter, onChange }) {
  const filterIcons = {
    'All': '📋',
    'Pending': '⏳',
    'In Progress': '🔄',
    'Completed': '✅'
  };

  return (
    <div className="filter-row">
      <span style={{fontWeight: 600, color: '#374151', marginRight: '15px'}}>Filter:</span>
      {filters.map((filter) => (
        <button
          key={filter.key}
          className={`filter-btn ${filter.key === selectedFilter ? 'active' : ''}`}
          onClick={() => onChange(filter.key)}
        >
          {filterIcons[filter.label]} {filter.label}
        </button>
      ))}
    </div>
  );
}

export default TaskFilter;

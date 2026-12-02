import React from 'react';

const STATUS_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'completed', label: 'Completed' },
];

const PRIORITY_OPTIONS = ['All', 'High', 'Medium', 'Low'];

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'dueDateAsc', label: 'Due Date (Earliest)' },
  { value: 'priorityDesc', label: 'Priority (High to Low)' },
];

function TaskFilters({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
  priorityFilter,
  onPriorityChange,
  sortBy,
  onSortChange,
  hasActiveFilters,
  onClearFilters,
}) {
  return (
    <section className="filters-panel" aria-label="Search and filter tasks">
      <div className="search-field">
        <label htmlFor="task-search" className="sr-only">
          Search tasks by title
        </label>
        <input
          id="task-search"
          type="search"
          className="input-control"
          placeholder="Search tasks by title..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="filters-controls">
        <div className="status-tabs" role="group" aria-label="Filter by status">
          {STATUS_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`filter-tab${
                statusFilter === option.value ? ' is-active' : ''
              }`}
              onClick={() => onStatusChange(option.value)}
              aria-pressed={statusFilter === option.value}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="select-group">
          <label htmlFor="priority-filter" className="select-label">
            Priority
          </label>
          <select
            id="priority-filter"
            className="select-control"
            value={priorityFilter}
            onChange={(e) => onPriorityChange(e.target.value)}
          >
            {PRIORITY_OPTIONS.map((priority) => (
              <option key={priority} value={priority}>
                {priority === 'All' ? 'All Priorities' : priority}
              </option>
            ))}
          </select>
        </div>

        <div className="select-group">
          <label htmlFor="sort-select" className="select-label">
            Sort
          </label>
          <select
            id="sort-select"
            className="select-control"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onClearFilters}
          >
            Reset
          </button>
        )}
      </div>
    </section>
  );
}

export default TaskFilters;

import React from 'react';
import TaskItem from './TaskItem';

function TaskList({
  tasks,
  totalTaskCount,
  loading,
  busyTaskId,
  hasActiveFilters,
  onToggleComplete,
  onViewTask,
  onEditTask,
  onDeleteTask,
  onAddTask,
  onClearFilters,
}) {
  if (loading) {
    return (
      <section className="state-card" aria-busy="true" aria-live="polite">
        <div className="spinner" aria-hidden="true" />
        <p className="state-title">Loading your tasks...</p>
        <p className="state-subtitle">Fetching latest data from MongoDB.</p>
      </section>
    );
  }

  if (totalTaskCount === 0) {
    return (
      <section className="state-card">
        <p className="state-title">No tasks yet</p>
        <p className="state-subtitle">
          Create your first task to start organizing your day.
        </p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={onAddTask}
        >
          + Create First Task
        </button>
      </section>
    );
  }

  if (tasks.length === 0 && hasActiveFilters) {
    return (
      <section className="state-card">
        <p className="state-title">No matching tasks</p>
        <p className="state-subtitle">
          Try adjusting your search query or filter selections.
        </p>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onClearFilters}
        >
          Clear Filters
        </button>
      </section>
    );
  }

  return (
    <section className="task-list" aria-label="Task list">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          isBusy={busyTaskId === task._id}
          onToggleComplete={onToggleComplete}
          onView={onViewTask}
          onEdit={onEditTask}
          onDelete={onDeleteTask}
        />
      ))}
    </section>
  );
}

export default TaskList;

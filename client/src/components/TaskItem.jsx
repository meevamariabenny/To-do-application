import React from 'react';
import { formatDueDate, isOverdue } from '../utils/dateUtils';

function TaskItem({
  task,
  isBusy,
  onToggleComplete,
  onView,
  onEdit,
  onDelete,
}) {
  const overdue = isOverdue(task.dueDate, task.completed);
  const prioritySlug = (task.priority || 'Medium').toLowerCase();

  return (
    <article
      className={`task-card${task.completed ? ' is-completed' : ''}`}
      aria-label={`Task: ${task.title}`}
    >
      <div className="task-card-main">
        <label className="task-checkbox-wrap">
          <input
            type="checkbox"
            className="task-checkbox"
            checked={task.completed}
            disabled={isBusy}
            onChange={() => onToggleComplete(task)}
            aria-label={`Mark "${task.title}" as ${
              task.completed ? 'incomplete' : 'completed'
            }`}
          />
          <span className="task-checkbox-box" aria-hidden="true" />
        </label>

        <div className="task-body">
          <div className="task-top-row">
            <button
              type="button"
              className="task-title-btn"
              onClick={() => onView(task)}
            >
              <span className="task-title">{task.title}</span>
            </button>

            <div className="task-badges">
              <span className={`badge badge-priority-${prioritySlug}`}>
                {task.priority}
              </span>
              <span
                className={`badge ${
                  task.completed ? 'badge-status-done' : 'badge-status-pending'
                }`}
              >
                {task.completed ? 'Completed' : 'Pending'}
              </span>
            </div>
          </div>

          {task.description && (
            <p className="task-description">{task.description}</p>
          )}

          <div className="task-meta">
            {task.dueDate ? (
              <span className={`meta-chip${overdue ? ' is-overdue' : ''}`}>
                Due {formatDueDate(task.dueDate)}
                {overdue ? ' (Overdue)' : ''}
              </span>
            ) : (
              <span className="meta-chip meta-muted">No due date</span>
            )}
          </div>
        </div>
      </div>

      <div className="task-actions">
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => onView(task)}
          disabled={isBusy}
        >
          Details
        </button>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => onEdit(task)}
          disabled={isBusy}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn btn-danger-outline btn-sm"
          onClick={() => onDelete(task)}
          disabled={isBusy}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskItem;

import React, { useEffect } from 'react';
import { formatDueDate, formatTimestamp, isOverdue } from '../utils/dateUtils';

function TaskDetailModal({
  task,
  isBusy,
  onClose,
  onToggleComplete,
  onEdit,
  onDelete,
}) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!task) return null;

  const overdue = isOverdue(task.dueDate, task.completed);
  const prioritySlug = (task.priority || 'Medium').toLowerCase();

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-detail-title"
      >
        <div className="modal-header">
          <div className="detail-badges">
            <span className={`badge badge-priority-${prioritySlug}`}>
              {task.priority} Priority
            </span>
            <span
              className={`badge ${
                task.completed ? 'badge-status-done' : 'badge-status-pending'
              }`}
            >
              {task.completed ? 'Completed' : 'Pending'}
            </span>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close details"
          >
            ✕
          </button>
        </div>

        <div className="detail-body">
          <h2 id="task-detail-title" className="detail-title">
            {task.title}
          </h2>

          <div className="detail-section">
            <span className="detail-label">Description</span>
            <p className="detail-text">
              {task.description ? task.description : 'No description provided.'}
            </p>
          </div>

          <dl className="detail-grid">
            <div>
              <dt className="detail-label">Due Date</dt>
              <dd className={`detail-value${overdue ? ' is-overdue' : ''}`}>
                {task.dueDate ? formatDueDate(task.dueDate) : 'Not set'}
                {overdue ? ' (Overdue)' : ''}
              </dd>
            </div>
            <div>
              <dt className="detail-label">Created</dt>
              <dd className="detail-value">{formatTimestamp(task.createdAt)}</dd>
            </div>
            <div>
              <dt className="detail-label">Last Updated</dt>
              <dd className="detail-value">{formatTimestamp(task.updatedAt)}</dd>
            </div>
          </dl>
        </div>

        <div className="modal-actions detail-actions">
          <button
            type="button"
            className="btn btn-secondary"
            disabled={isBusy}
            onClick={() => onToggleComplete(task)}
          >
            {task.completed ? 'Mark as Pending' : 'Mark as Completed'}
          </button>
          <div className="detail-actions-right">
            <button
              type="button"
              className="btn btn-danger-outline"
              disabled={isBusy}
              onClick={() => onDelete(task)}
            >
              Delete
            </button>
            <button
              type="button"
              className="btn btn-primary"
              disabled={isBusy}
              onClick={() => onEdit(task)}
            >
              Edit Task
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaskDetailModal;

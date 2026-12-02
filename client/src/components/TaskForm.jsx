import React, { useEffect, useRef, useState } from 'react';
import { toDateInputValue } from '../utils/dateUtils';

const PRIORITIES = ['Low', 'Medium', 'High'];

function TaskForm({ initialTask, isSubmitting, onSubmit, onCancel }) {
  const isEditMode = Boolean(initialTask);

  const [title, setTitle] = useState(initialTask ? initialTask.title : '');
  const [description, setDescription] = useState(
    initialTask ? initialTask.description || '' : ''
  );
  const [priority, setPriority] = useState(
    initialTask ? initialTask.priority || 'Medium' : 'Medium'
  );
  const [dueDate, setDueDate] = useState(
    initialTask ? toDateInputValue(initialTask.dueDate) : ''
  );
  const [completed, setCompleted] = useState(
    initialTask ? Boolean(initialTask.completed) : false
  );
  const [validationError, setValidationError] = useState('');

  const titleInputRef = useRef(null);

  useEffect(() => {
    if (titleInputRef.current) {
      titleInputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isSubmitting) {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSubmitting, onCancel]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setValidationError('Task title is required.');
      return;
    }
    if (trimmedTitle.length > 120) {
      setValidationError('Task title cannot exceed 120 characters.');
      return;
    }
    if (description.trim().length > 1000) {
      setValidationError('Description cannot exceed 1000 characters.');
      return;
    }

    setValidationError('');
    onSubmit({
      title: trimmedTitle,
      description: description.trim(),
      priority,
      dueDate: dueDate || null,
      ...(isEditMode ? { completed } : {}),
    });
  };

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isSubmitting) {
          onCancel();
        }
      }}
    >
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-form-title"
      >
        <div className="modal-header">
          <h2 id="task-form-title" className="modal-title">
            {isEditMode ? 'Edit Task' : 'Add New Task'}
          </h2>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onCancel}
            disabled={isSubmitting}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="task-form">
          {validationError && (
            <div className="form-error" role="alert">
              {validationError}
            </div>
          )}

          <div className="form-field">
            <label htmlFor="task-title-input" className="form-label">
              Title <span className="required-mark">*</span>
            </label>
            <input
              ref={titleInputRef}
              id="task-title-input"
              type="text"
              className="input-control"
              placeholder="e.g., Prepare sprint review slides"
              maxLength={120}
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (validationError) setValidationError('');
              }}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="task-desc-input" className="form-label">
              Description
            </label>
            <textarea
              id="task-desc-input"
              className="textarea-control"
              rows={3}
              maxLength={1000}
              placeholder="Add optional notes or steps..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="task-priority-input" className="form-label">
                Priority
              </label>
              <select
                id="task-priority-input"
                className="select-control"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                {PRIORITIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="task-due-input" className="form-label">
                Due Date
              </label>
              <input
                id="task-due-input"
                type="date"
                className="input-control"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
          </div>

          {isEditMode && (
            <label className="form-checkbox-row">
              <input
                type="checkbox"
                checked={completed}
                onChange={(e) => setCompleted(e.target.checked)}
              />
              <span>Mark this task as completed</span>
            </label>
          )}

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? 'Saving...'
                : isEditMode
                ? 'Save Changes'
                : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskForm;

import React from 'react';

function Header({ onAddTask }) {
  return (
    <header className="app-header">
      <div className="app-header-text">
        <div className="brand-row">
          <span className="brand-mark" aria-hidden="true">
            ✓
          </span>
          <h1 className="app-title">TaskFlow</h1>
        </div>
        <p className="app-subtitle">
          Organize your daily work, track priorities, and stay on top of deadlines.
        </p>
      </div>
      <button
        type="button"
        className="btn btn-primary add-task-btn"
        onClick={onAddTask}
      >
        <span aria-hidden="true">+</span> Add Task
      </button>
    </header>
  );
}

export default Header;

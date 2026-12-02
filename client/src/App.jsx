import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import TaskFilters from './components/TaskFilters';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import TaskDetailModal from './components/TaskDetailModal';
import ConfirmDialog from './components/ConfirmDialog';
import {
  createTask,
  deleteTask,
  getTasks,
  toggleTaskComplete,
  updateTask,
} from './services/taskService';

const PRIORITY_WEIGHT = {
  High: 3,
  Medium: 2,
  Low: 1,
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [detailTask, setDetailTask] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [busyTaskId, setBusyTaskId] = useState(null);

  const showFeedback = useCallback((type, message) => {
    setFeedback({ type, message });
  }, []);

  useEffect(() => {
    if (!feedback) return undefined;
    const timer = setTimeout(() => {
      setFeedback(null);
    }, 4000);
    return () => clearTimeout(timer);
  }, [feedback]);

  const fetchTasks = useCallback(async ({ showLoading = true } = {}) => {
    if (showLoading) {
      setLoading(true);
    }
    setError('');

    try {
      const response = await getTasks();
      const loadedTasks = Array.isArray(response.data) ? response.data : [];
      setTasks(loadedTasks);
      return loadedTasks;
    } catch (err) {
      setError(err.message || 'Failed to load tasks.');
      return null;
    } finally {
      if (showLoading) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    fetchTasks({ showLoading: true });
  }, [fetchTasks]);

  const counts = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((task) => task.completed).length;
    const pending = total - completed;
    return { total, pending, completed };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = tasks.filter((task) => {
      if (statusFilter === 'pending' && task.completed) return false;
      if (statusFilter === 'completed' && !task.completed) return false;

      if (priorityFilter !== 'All' && task.priority !== priorityFilter) {
        return false;
      }

      if (
        normalizedQuery &&
        !task.title.toLowerCase().includes(normalizedQuery)
      ) {
        return false;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'oldest') {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }

      if (sortBy === 'dueDateAsc') {
        if (!a.dueDate && !b.dueDate) {
          return new Date(b.createdAt) - new Date(a.createdAt);
        }
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        const diff = new Date(a.dueDate) - new Date(b.dueDate);
        return diff !== 0 ? diff : new Date(b.createdAt) - new Date(a.createdAt);
      }

      if (sortBy === 'priorityDesc') {
        const diff =
          (PRIORITY_WEIGHT[b.priority] || 0) -
          (PRIORITY_WEIGHT[a.priority] || 0);
        return diff !== 0 ? diff : new Date(b.createdAt) - new Date(a.createdAt);
      }

      // Default: newest first
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [tasks, searchQuery, statusFilter, priorityFilter, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    statusFilter !== 'all' ||
    priorityFilter !== 'All';

  const handleClearFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setPriorityFilter('All');
  };

  const handleOpenAddForm = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (task) => {
    setDetailTask(null);
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    if (isSubmitting) return;
    setIsFormOpen(false);
    setEditingTask(null);
  };

  const handleFormSubmit = async (formData) => {
    setIsSubmitting(true);
    try {
      if (editingTask) {
        const response = await updateTask(editingTask._id, formData);
        await fetchTasks({ showLoading: false });
        setIsFormOpen(false);
        setEditingTask(null);
        showFeedback('success', response.message || 'Task updated successfully.');
      } else {
        const response = await createTask(formData);
        await fetchTasks({ showLoading: false });
        setIsFormOpen(false);
        showFeedback('success', response.message || 'Task created successfully.');
      }
    } catch (err) {
      showFeedback('error', err.message || 'Unable to save task.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleComplete = async (task) => {
    setBusyTaskId(task._id);
    try {
      const response = await toggleTaskComplete(task._id, !task.completed);
      const latestTasks = await fetchTasks({ showLoading: false });

      if (detailTask && detailTask._id === task._id && latestTasks) {
        const refreshed = latestTasks.find((item) => item._id === task._id);
        setDetailTask(refreshed || null);
      }

      showFeedback(
        'success',
        response.message || 'Task status updated successfully.'
      );
    } catch (err) {
      showFeedback('error', err.message || 'Unable to update task status.');
    } finally {
      setBusyTaskId(null);
    }
  };

  const handleRequestDelete = (task) => {
    setDetailTask(null);
    setTaskToDelete(task);
  };

  const handleConfirmDelete = async () => {
    if (!taskToDelete) return;
    setBusyTaskId(taskToDelete._id);
    try {
      const response = await deleteTask(taskToDelete._id);
      await fetchTasks({ showLoading: false });
      setTaskToDelete(null);
      showFeedback('success', response.message || 'Task deleted successfully.');
    } catch (err) {
      showFeedback('error', err.message || 'Unable to delete task.');
    } finally {
      setBusyTaskId(null);
    }
  };

  return (
    <div className="app-shell">
      <div className="app-container">
        <Header onAddTask={handleOpenAddForm} />

        {feedback && (
          <div
            className={`banner banner-${feedback.type}`}
            role={feedback.type === 'error' ? 'alert' : 'status'}
          >
            <span>{feedback.message}</span>
            <button
              type="button"
              className="banner-close"
              onClick={() => setFeedback(null)}
              aria-label="Dismiss notification"
            >
              ✕
            </button>
          </div>
        )}

        {error && (
          <div className="banner banner-error" role="alert">
            <span>{error}</span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => fetchTasks({ showLoading: true })}
            >
              Retry
            </button>
          </div>
        )}

        <main className="app-main">
          <SummaryCards
            total={counts.total}
            pending={counts.pending}
            completed={counts.completed}
            activeStatus={statusFilter}
            onSelectStatus={setStatusFilter}
          />

          <TaskFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            priorityFilter={priorityFilter}
            onPriorityChange={setPriorityFilter}
            sortBy={sortBy}
            onSortChange={setSortBy}
            hasActiveFilters={hasActiveFilters}
            onClearFilters={handleClearFilters}
          />

          <TaskList
            tasks={filteredTasks}
            totalTaskCount={tasks.length}
            loading={loading}
            busyTaskId={busyTaskId}
            hasActiveFilters={hasActiveFilters}
            onToggleComplete={handleToggleComplete}
            onViewTask={setDetailTask}
            onEditTask={handleOpenEditForm}
            onDeleteTask={handleRequestDelete}
            onAddTask={handleOpenAddForm}
            onClearFilters={handleClearFilters}
          />
        </main>
      </div>

      {isFormOpen && (
        <TaskForm
          initialTask={editingTask}
          isSubmitting={isSubmitting}
          onSubmit={handleFormSubmit}
          onCancel={handleCloseForm}
        />
      )}

      {detailTask && (
        <TaskDetailModal
          task={detailTask}
          isBusy={busyTaskId === detailTask._id}
          onClose={() => setDetailTask(null)}
          onToggleComplete={handleToggleComplete}
          onEdit={handleOpenEditForm}
          onDelete={handleRequestDelete}
        />
      )}

      {taskToDelete && (
        <ConfirmDialog
          title="Delete Task"
          message={`Are you sure you want to delete "${taskToDelete.title}"? This action cannot be undone.`}
          confirmLabel="Delete Task"
          isBusy={busyTaskId === taskToDelete._id}
          onConfirm={handleConfirmDelete}
          onCancel={() => {
            if (busyTaskId !== taskToDelete._id) {
              setTaskToDelete(null);
            }
          }}
        />
      )}
    </div>
  );
}

export default App;

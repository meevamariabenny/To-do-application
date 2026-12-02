const mongoose = require('mongoose');
const Task = require('../models/Task');

const VALID_PRIORITIES = ['Low', 'Medium', 'High'];

/**
 * Helper to create an Error with an HTTP status code.
 */
const createHttpError = (statusCode, message) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
};

/**
 * Validate and normalize task payload fields for create/update.
 */
const validateTaskPayload = (body, { isUpdate = false } = {}) => {
  const errors = [];
  const data = {};

  if (!isUpdate || body.title !== undefined) {
    if (typeof body.title !== 'string' || !body.title.trim()) {
      errors.push('Task title is required');
    } else if (body.title.trim().length > 120) {
      errors.push('Task title cannot exceed 120 characters');
    } else {
      data.title = body.title.trim();
    }
  }

  if (body.description !== undefined) {
    if (body.description === null) {
      data.description = '';
    } else if (typeof body.description !== 'string') {
      errors.push('Description must be a string');
    } else if (body.description.trim().length > 1000) {
      errors.push('Description cannot exceed 1000 characters');
    } else {
      data.description = body.description.trim();
    }
  }

  if (body.priority !== undefined) {
    if (!VALID_PRIORITIES.includes(body.priority)) {
      errors.push('Priority must be Low, Medium, or High');
    } else {
      data.priority = body.priority;
    }
  }

  if (body.completed !== undefined) {
    if (typeof body.completed !== 'boolean') {
      errors.push('Completed must be a boolean value');
    } else {
      data.completed = body.completed;
    }
  }

  if (body.dueDate !== undefined) {
    if (body.dueDate === null || body.dueDate === '') {
      data.dueDate = null;
    } else {
      const parsedDate = new Date(body.dueDate);
      if (Number.isNaN(parsedDate.getTime())) {
        errors.push('Due date must be a valid date');
      } else {
        data.dueDate = parsedDate;
      }
    }
  }

  return { errors, data };
};

/**
 * @desc    Get all tasks (supports optional status, priority, search, sort query params)
 * @route   GET /api/tasks
 */
const getTasks = async (req, res, next) => {
  try {
    const { status, priority, search, sort } = req.query;
    const filter = {};

    if (status === 'pending') {
      filter.completed = false;
    } else if (status === 'completed') {
      filter.completed = true;
    }

    if (priority && VALID_PRIORITIES.includes(priority)) {
      filter.priority = priority;
    }

    if (typeof search === 'string' && search.trim()) {
      const escapedSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.title = { $regex: escapedSearch, $options: 'i' };
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'oldest') {
      sortOption = { createdAt: 1 };
    } else if (sort === 'dueDateAsc') {
      sortOption = { dueDate: 1, createdAt: -1 };
    } else if (sort === 'dueDateDesc') {
      sortOption = { dueDate: -1, createdAt: -1 };
    }

    const tasks = await Task.find(filter).sort(sortOption);

    res.status(200).json({
      success: true,
      message: 'Tasks retrieved successfully',
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a single task by ID
 * @route   GET /api/tasks/:id
 */
const getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(createHttpError(400, 'Invalid task ID format'));
    }

    const task = await Task.findById(id);
    if (!task) {
      return next(createHttpError(404, 'Task not found'));
    }

    res.status(200).json({
      success: true,
      message: 'Task retrieved successfully',
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new task
 * @route   POST /api/tasks
 */
const createTask = async (req, res, next) => {
  try {
    const { errors, data } = validateTaskPayload(req.body || {}, { isUpdate: false });

    if (errors.length > 0) {
      return next(createHttpError(400, errors.join('. ')));
    }

    const task = await Task.create(data);

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update an existing task
 * @route   PUT /api/tasks/:id
 */
const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(createHttpError(400, 'Invalid task ID format'));
    }

    const { errors, data } = validateTaskPayload(req.body || {}, { isUpdate: true });

    if (errors.length > 0) {
      return next(createHttpError(400, errors.join('. ')));
    }

    if (Object.keys(data).length === 0) {
      return next(createHttpError(400, 'No valid fields provided for update'));
    }

    const updatedTask = await Task.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });

    if (!updatedTask) {
      return next(createHttpError(404, 'Task not found'));
    }

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: updatedTask,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Toggle or explicitly set task completion status
 * @route   PATCH /api/tasks/:id/complete
 */
const toggleTaskComplete = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(createHttpError(400, 'Invalid task ID format'));
    }

    const task = await Task.findById(id);
    if (!task) {
      return next(createHttpError(404, 'Task not found'));
    }

    if (req.body && req.body.completed !== undefined) {
      if (typeof req.body.completed !== 'boolean') {
        return next(createHttpError(400, 'Completed must be a boolean value'));
      }
      task.completed = req.body.completed;
    } else {
      task.completed = !task.completed;
    }

    const updatedTask = await task.save();

    res.status(200).json({
      success: true,
      message: updatedTask.completed
        ? 'Task marked as completed'
        : 'Task marked as pending',
      data: updatedTask,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a task
 * @route   DELETE /api/tasks/:id
 */
const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(createHttpError(400, 'Invalid task ID format'));
    }

    const deletedTask = await Task.findByIdAndDelete(id);
    if (!deletedTask) {
      return next(createHttpError(404, 'Task not found'));
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      data: deletedTask,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  toggleTaskComplete,
  deleteTask,
};

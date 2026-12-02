const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
).replace(/\/+$/, '');

const TASKS_ENDPOINT = `${API_BASE_URL}/tasks`;

/**
 * Parse fetch responses uniformly and throw readable error messages.
 */
const request = async (url, options = {}) => {
  let response;

  try {
    response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    });
  } catch {
    throw new Error(
      'Unable to reach the server. Please verify that the backend is running.'
    );
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok || (payload && payload.success === false)) {
    const message =
      (payload && payload.message) ||
      `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return payload;
};

export const getTasks = async () => {
  return request(TASKS_ENDPOINT, { method: 'GET' });
};

export const getTaskById = async (id) => {
  return request(`${TASKS_ENDPOINT}/${id}`, { method: 'GET' });
};

export const createTask = async (taskData) => {
  return request(TASKS_ENDPOINT, {
    method: 'POST',
    body: JSON.stringify(taskData),
  });
};

export const updateTask = async (id, taskData) => {
  return request(`${TASKS_ENDPOINT}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(taskData),
  });
};

export const toggleTaskComplete = async (id, completed) => {
  const body =
    typeof completed === 'boolean' ? JSON.stringify({ completed }) : undefined;

  return request(`${TASKS_ENDPOINT}/${id}/complete`, {
    method: 'PATCH',
    ...(body ? { body } : {}),
  });
};

export const deleteTask = async (id) => {
  return request(`${TASKS_ENDPOINT}/${id}`, {
    method: 'DELETE',
  });
};

/**
 * Extract YYYY-MM-DD from an ISO date string or Date for <input type="date"> values.
 */
export const toDateInputValue = (dateValue) => {
  if (!dateValue) return '';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 10);
};

/**
 * Format a task due date consistently without timezone off-by-one shifts.
 */
export const formatDueDate = (dateValue) => {
  if (!dateValue) return '';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
};

/**
 * Format createdAt / updatedAt timestamps in the user's local timezone.
 */
export const formatTimestamp = (dateValue) => {
  if (!dateValue) return '';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
};

/**
 * Determine if an incomplete task's due date is strictly before today's local date.
 */
export const isOverdue = (dueDate, completed) => {
  if (!dueDate || completed) return false;
  const dueKey = toDateInputValue(dueDate);
  if (!dueKey) return false;

  const now = new Date();
  const todayKey = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-');

  return dueKey < todayKey;
};

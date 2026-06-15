/**
 * Build a 400 validation error that flows through the central error handler,
 * so every error response shares the same { error: { status, message } } shape.
 */
const validationError = (message) => {
  const error = new Error(message);
  error.status = 400;
  return error;
};

const validateTask = (req, res, next) => {
  const { title, description } = req.body;

  if (!title || typeof title !== 'string') {
    return next(validationError('Title is required and must be a string'));
  }

  if (title.trim().length < 3) {
    return next(validationError('Title must be at least 3 characters long'));
  }

  if (title.length > 100) {
    return next(validationError('Title cannot exceed 100 characters'));
  }

  if (description !== undefined && typeof description !== 'string') {
    return next(validationError('Description must be a string'));
  }

  if (description && description.length > 500) {
    return next(validationError('Description cannot exceed 500 characters'));
  }

  if (req.body.completed !== undefined && typeof req.body.completed !== 'boolean') {
    return next(validationError('Completed must be a boolean'));
  }

  next();
};

module.exports = {
  validateTask
};

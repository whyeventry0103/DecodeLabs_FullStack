const validateTask = (req, res, next) => {
  const { title, description } = req.body;

  if (req.method === 'POST' || req.method === 'PUT') {
    if (!title || typeof title !== 'string') {
      return res.status(400).json({
        error: 'Title is required and must be a string'
      });
    }

    if (title.trim().length < 3) {
      return res.status(400).json({
        error: 'Title must be at least 3 characters long'
      });
    }

    if (title.length > 100) {
      return res.status(400).json({
        error: 'Title cannot exceed 100 characters'
      });
    }

    if (description && typeof description !== 'string') {
      return res.status(400).json({
        error: 'Description must be a string'
      });
    }

    if (description && description.length > 500) {
      return res.status(400).json({
        error: 'Description cannot exceed 500 characters'
      });
    }
  }

  next();
};

module.exports = {
  validateTask
};

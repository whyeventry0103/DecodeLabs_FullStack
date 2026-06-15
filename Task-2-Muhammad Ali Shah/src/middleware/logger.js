const logger = (req, res, next) => {
  // Keep test output clean; Jest sets NODE_ENV to 'test'.
  if (process.env.NODE_ENV !== 'test') {
    const method = req.method;
    const route = req.originalUrl;
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${method} ${route}`);
  }
  next();
};

module.exports = logger;

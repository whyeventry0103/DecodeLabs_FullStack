const errorHandler = (err, req, res, _next) => {
  // Express's JSON body parser throws a SyntaxError on malformed payloads.
  const isJsonParseError =
    err.type === 'entity.parse.failed' ||
    (err instanceof SyntaxError && 'body' in err);

  const status = isJsonParseError ? 400 : err.status || 500;
  const message = isJsonParseError
    ? 'Invalid JSON payload'
    : err.message || 'Internal Server Error';

  // Only log unexpected server errors; expected 4xx responses are not noise.
  if (status >= 500) {
    console.error(err.stack);
  }

  res.status(status).json({
    error: {
      status,
      message
    }
  });
};

module.exports = errorHandler;

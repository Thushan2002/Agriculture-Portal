export function notFound(req, res) {
  res.status(404).json({ success: false, error: 'Route not found' });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  if (error.name === 'ValidationError' || error.name === 'CastError' || error.code === 11000) {
    const message = error.code === 11000
      ? 'A record with this value already exists'
      : error.message;
    return res.status(400).json({ success: false, error: message });
  }

  console.error(error);
  return res.status(error.status || 500).json({
    success: false,
    error: error.status ? error.message : 'Internal server error'
  });
}

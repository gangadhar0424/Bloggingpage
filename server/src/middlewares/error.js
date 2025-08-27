const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({
    error: {
      code: status,
      message: err.message || 'Internal Server Error',
      details: err.details || undefined
    }
  });
};

module.exports = errorHandler;

function errorHandler(error, req, res, next) {
  const statusCode = error.statusCode || 500

  res.status(statusCode).json({
    ok: false,
    error: error.message || 'Error interno del servidor demo.',
    statusCode,
  })
}

module.exports = errorHandler

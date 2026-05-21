function requestLogger(req, res, next) {
  req.requestTime = new Date().toISOString()
  next()
}

module.exports = requestLogger

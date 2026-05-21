const cors = require('cors')
const dotenv = require('dotenv')
const express = require('express')
const morgan = require('morgan')

const badgeRoutes = require('./routes/badge.routes')
const decisionRoutes = require('./routes/decision.routes')
const evidenceRoutes = require('./routes/evidence.routes')
const fichaRoutes = require('./routes/ficha.routes')
const logRoutes = require('./routes/log.routes')
const progressRoutes = require('./routes/progress.routes')
const reportRoutes = require('./routes/report.routes')
const userRoutes = require('./routes/user.routes')
const errorHandler = require('./middleware/errorHandler')
const notFound = require('./middleware/notFound')
const requestLogger = require('./middleware/requestLogger')

dotenv.config()

const app = express()
const port = process.env.PORT || 4000
const corsOrigin = process.env.CORS_ORIGIN || '*'
const corsOptions = corsOrigin === '*' ? { origin: true } : { origin: corsOrigin.split(',') }

app.use(cors(corsOptions))
app.use(express.json())
app.use(morgan('dev'))
app.use(requestLogger)

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'LVOGS API demo',
    mode: 'demo',
    timestamp: new Date().toISOString(),
  })
})

app.use('/api/users', userRoutes)
app.use('/api/fichas', fichaRoutes)
app.use('/api/progress', progressRoutes)
app.use('/api/evidences', evidenceRoutes)
app.use('/api/decisions', decisionRoutes)
app.use('/api/badges', badgeRoutes)
app.use('/api/reports', reportRoutes)
app.use('/api/logs', logRoutes)

app.use(notFound)
app.use(errorHandler)

const server = app.listen(port, () => {
  console.log(`LVOGS API demo listening on http://localhost:${port}`)
})

module.exports = { app, server }

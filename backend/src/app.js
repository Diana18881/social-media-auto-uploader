const cors = require('cors')
const express = require('express')
const uploadRoutes = require('./routes/uploadRoutes')
const { uploadsDir } = require('./config/upload')

const app = express()

const allowedOrigins = new Set([
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:5174',
  'http://127.0.0.1:5174',
])

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin) || origin === process.env.CLIENT_ORIGIN) {
        callback(null, true)
        return
      }

      callback(new Error(`Origin ${origin} is not allowed by CORS.`))
    },
  }),
)
app.use('/uploads', express.static(uploadsDir))

app.get('/', (_request, response) => {
  response.json({
    name: 'Social Media Auto Uploader API',
    status: 'running',
    endpoints: ['GET /health', 'POST /upload'],
  })
})

app.get('/health', (_request, response) => {
  response.json({ status: 'ok' })
})

app.use(uploadRoutes)

app.use((error, _request, response, _next) => {
  const statusCode = error.statusCode ?? 500
  const message = error.message ?? 'Internal server error.'

  response.status(statusCode).json({ message })
})

module.exports = app

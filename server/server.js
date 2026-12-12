
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import connectDB from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import itemRoutes from './routes/itemRoutes.js'

dotenv.config()

const app = express()

app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://find-it-website-iflk.vercel.app',
    'https://find-it-website-kohl.vercel.app'
  ]
}))

app.use(express.json())

app.use('/api/items', itemRoutes)
app.use('/api/auth', authRoutes)

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to FindIt API'
  })
})

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'FindIt server is running',
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
  })
})

const startServer = async () => {
  await connectDB()

  const PORT = process.env.PORT || 5000

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}

startServer()

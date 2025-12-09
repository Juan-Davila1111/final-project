import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser' //Establecer las cookies

import { connectDB } from './lib/db.js'

//? Routes
import authRoutes from './routes/auth.route.js'
import userRoutes from './routes/user.route.js'

//? Sólo desarrollo
import morgan from 'morgan'

dotenv.config()
const PORT = process.env.PORT ?? 3000

const app = express()
app.use(cors())
app.use(express.json())
app.use(cookieParser())
app.use(morgan('dev'))

app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)

app.listen(PORT, () => {
    console.log("Server is running on http://localhost:" + PORT)
    connectDB()
})
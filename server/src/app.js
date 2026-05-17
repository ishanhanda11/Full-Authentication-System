const express = require('express')
const app = express()
const cookieParser = require('cookie-parser')
const authRouter = require('./routes/auth.routes')
const userRouter = require('./routes/user.routes')
const cors = require('cors')
app.use(express.json())
app.use(cors({
    origin: 'http://localhost:5173', // your frontend URL
    credentials: true
}))
app.use(cookieParser())

app.use('/api/auth/', authRouter)
app.use('/api/user/',userRouter)
module.exports = app
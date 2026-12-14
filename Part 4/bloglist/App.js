const express = require('express')
const cors = require('cors')

const blogsRouter = require('./routers/blogs')
const usersRouter = require('./routers/users')
const loginRouter = require('./routers/login')

const middleware = require('./utils/middleware')

const app = express()

app.use(cors())
app.use(express.json())

app.use(middleware.tokenExtractor)

app.use('/api/blogs', blogsRouter)
app.use('/api/users', usersRouter)
app.use('/api/login', loginRouter)

app.use(middleware.errorHandler)

module.exports = app
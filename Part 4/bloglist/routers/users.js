const usersRouter = require('express').Router()
const users = require('../controllers/users')

usersRouter.get('/', users.getAll)
usersRouter.post('/', users.create)

module.exports = usersRouter
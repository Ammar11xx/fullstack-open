const bcrypt = require('bcryptjs')
const User = require('../models/user')

const getAll = async (request, response) => {
  const users = await User.find({}).populate('blogs')

  response.json(users)
}

const create = async (request, response) => {
  const body = request.body

  if (
    !body.username ||
    !body.password ||
    body.username.length < 3 ||
    body.password.length < 3
  ) {
    return response.status(400).json({
      error: 'username and password must be at least 3 characters long'
    })
  }

  const saltRounds = 10
  const passwordHash = await bcrypt.hash(body.password, saltRounds)

  const user = new User({
    username: body.username,
    name: body.name,
    passwordHash
  })

  const savedUser = await user.save()

  response.status(201).json(savedUser)
}

module.exports = {
  getAll,
  create
}
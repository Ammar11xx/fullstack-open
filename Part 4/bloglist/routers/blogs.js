const blogsRouter = require('express').Router()
const blogs = require('../controllers/blogs')
const middleware = require('../utils/middleware')

blogsRouter.get('/', blogs.getAll)

blogsRouter.post(
  '/',
  middleware.userExtractor,
  blogs.create
)

blogsRouter.delete(
  '/:id',
  middleware.userExtractor,
  blogs.remove
)

blogsRouter.put('/:id', blogs.update)

module.exports = blogsRouter
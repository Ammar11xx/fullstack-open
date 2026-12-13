const blogsRouter = require('express').Router()
const blogsController = require('../controllers/blogs')

blogsRouter.get('/', blogsController.getAllBlogs)
blogsRouter.post('/', blogsController.createBlog)

module.exports = blogsRouter
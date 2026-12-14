require('dotenv').config()

const dns = require('node:dns')
dns.setServers(['8.8.8.8', '8.8.4.4'])

const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const Blog = require('../models/blog')

const {
  before,
  beforeEach,
  after,
  test,
  describe
} = require('node:test')

const assert = require('node:assert')

const api = supertest(app)

const initialBlogs = [
  {
    title: 'Blog 1',
    author: 'Author 1',
    url: 'https://blog1.com',
    likes: 5
  },
  {
    title: 'Blog 2',
    author: 'Author 2',
    url: 'https://blog2.com',
    likes: 10
  }
]

let blogsInDb

const blogs = async () => {
  const blogs = await Blog.find({})
  return blogs.map(blog => blog.toJSON())
}

before(async () => {
  await mongoose.connect(process.env.MONGODB_URI_TEST, { family: 4 })
})

beforeEach(async () => {
  await Blog.deleteMany({})

  const blogObjects = initialBlogs.map(blog => new Blog(blog))
  await Blog.insertMany(blogObjects)

  blogsInDb = await blogs()
})

after(async () => {
  await mongoose.connection.close()
})

describe('when there are initially some blogs saved', () => {
  test('blogs are returned as JSON and the correct amount', async () => {
    const response = await api.get('/api/blogs')

    assert.strictEqual(response.status, 200)
    assert.strictEqual(response.body.length, initialBlogs.length)
  })

  test('blogs have an id property instead of _id', async () => {
    const response = await api.get('/api/blogs')

    assert.ok(response.body[0].id !== undefined)
    assert.strictEqual(response.body[0]._id, undefined)
  })

  test('a new blog can be created', async () => {
    const newBlog = {
      title: 'New Blog',
      author: 'New Author',
      url: 'https://newblog.com',
      likes: 7
    }

    await api
      .post('/api/blogs')
      .send(newBlog)
      .expect(201)
      .expect('Content-Type', /application\/json/)

    const blogsAtEnd = await blogs()

    assert.strictEqual(
      blogsAtEnd.length,
      initialBlogs.length + 1
    )

    const titles = blogsAtEnd.map(blog => blog.title)

    assert.ok(titles.includes('New Blog'))
  })

  test('likes defaults to 0 if it is missing', async () => {
    const newBlog = {
      title: 'Blog without likes',
      author: 'Author',
      url: 'https://nolikes.com'
    }

    const response = await api
      .post('/api/blogs')
      .send(newBlog)
      .expect(201)

    assert.strictEqual(response.body.likes, 0)
  })

  test('blog without title or url is not created', async () => {
    const newBlog = {
      author: 'Author',
      likes: 5
    }

    await api
      .post('/api/blogs')
      .send(newBlog)
      .expect(400)

    const blogsAtEnd = await blogs()

    assert.strictEqual(
      blogsAtEnd.length,
      initialBlogs.length
    )
  })

  test('a blog can be deleted', async () => {
    const blogToDelete = blogsInDb[0]

    await api
      .delete(`/api/blogs/${blogToDelete.id}`)
      .expect(204)

    const blogsAtEnd = await blogs()

    assert.strictEqual(
      blogsAtEnd.length,
      initialBlogs.length - 1
    )

    const titles = blogsAtEnd.map(blog => blog.title)

    assert.ok(!titles.includes(blogToDelete.title))
  })

  test('deleting a blog that does not exist returns 204', async () => {
    await api
      .delete('/api/blogs/507f1f77bcf86cd799439011')
      .expect(204)
  })

  test('a blog can be updated', async () => {
    const blogToUpdate = blogsInDb[0]

    const updatedBlog = {
      title: blogToUpdate.title,
      author: blogToUpdate.author,
      url: blogToUpdate.url,
      likes: 25
    }

    const response = await api
      .put(`/api/blogs/${blogToUpdate.id}`)
      .send(updatedBlog)
      .expect(200)

    assert.strictEqual(response.body.likes, 25)

    const blogsAtEnd = await blogs()

    const blogAtEnd = blogsAtEnd.find(
      blog => blog.id === blogToUpdate.id
    )

    assert.strictEqual(blogAtEnd.likes, 25)
  })

  test('updating a blog that does not exist returns 404', async () => {
    const updatedBlog = {
      title: 'Updated Blog',
      author: 'Updated Author',
      url: 'https://updatedblog.com',
      likes: 20
    }

    await api
      .put('/api/blogs/507f1f77bcf86cd799439011')
      .send(updatedBlog)
      .expect(404)
  })
})
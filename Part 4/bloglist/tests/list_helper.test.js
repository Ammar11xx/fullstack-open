const { test, describe } = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list_helper')

test('dummy returns one', () => {
  const blogs = []

  const result = listHelper.dummy(blogs)
  assert.strictEqual(result, 1)
})

describe('total likes', () => {
  const listWithOneBlog = [
    {
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      likes: 5
    }
  ]

  test('when list has only one blog, equals the likes of that', () => {
    const result = listHelper.totalLikes(listWithOneBlog)
    assert.strictEqual(result, 5)
  })

  test('when list has multiple blogs, equals the total likes', () => {
    const blogs = [
      { title: 'Blog 1', likes: 5 },
      { title: 'Blog 2', likes: 10 },
      { title: 'Blog 3', likes: 3 }
    ]

    const result = listHelper.totalLikes(blogs)
    assert.strictEqual(result, 18)
  })
})

describe('favorite blog', () => {
  const blogs = [
    {
      title: 'Blog 1',
      author: 'Author 1',
      likes: 5
    },
    {
      title: 'Blog 2',
      author: 'Author 2',
      likes: 20
    },
    {
      title: 'Blog 3',
      author: 'Author 3',
      likes: 10
    }
  ]

  test('returns the blog with the most likes', () => {
    const result = listHelper.favoriteBlog(blogs)

    assert.deepStrictEqual(result, blogs[1])
  })
})

describe('most blogs', () => {
  const blogs = [
    { author: 'Robert C. Martin', title: 'Blog 1', likes: 10 },
    { author: 'Martin Fowler', title: 'Blog 2', likes: 5 },
    { author: 'Robert C. Martin', title: 'Blog 3', likes: 7 },
    { author: 'Edsger W. Dijkstra', title: 'Blog 4', likes: 12 },
    { author: 'Robert C. Martin', title: 'Blog 5', likes: 3 }
  ]

  test('author with the most blogs', () => {
    const result = listHelper.mostBlogs(blogs)

    assert.deepStrictEqual(result, {
      author: 'Robert C. Martin',
      blogs: 3
    })
  })
})

describe('most likes', () => {
  const blogs = [
    { author: 'Robert C. Martin', title: 'Blog 1', likes: 10 },
    { author: 'Martin Fowler', title: 'Blog 2', likes: 5 },
    { author: 'Robert C. Martin', title: 'Blog 3', likes: 15 },
    { author: 'Edsger W. Dijkstra', title: 'Blog 4', likes: 17 },
    { author: 'Martin Fowler', title: 'Blog 5', likes: 10 }
  ]

  test('author with the most likes', () => {
    const result = listHelper.mostLikes(blogs)

    assert.deepStrictEqual(result, {
      author: 'Robert C. Martin',
      likes: 25
    })
  })
})
const dummy = (blogs) => {
  return 1
}

const totalLikes = (blogs) => {
  const reducer = (sum, blog) => {
    return sum + blog.likes
  }

  return blogs.reduce(reducer, 0)
}

const favoriteBlog = (blogs) => {
  const reducer = (favorite, blog) => {
    return blog.likes > favorite.likes ? blog : favorite
  }

  return blogs.reduce(reducer)
}

const mostBlogs = (blogs) => {
  const blogCounts = blogs.reduce((counts, blog) => {
    counts[blog.author] = (counts[blog.author] || 0) + 1
    return counts
  }, {})

  const author = Object.keys(blogCounts).reduce((best, current) => {
    return blogCounts[current] > blogCounts[best] ? current : best
  })

  return {
    author: author,
    blogs: blogCounts[author]
  }
}

const mostLikes = (blogs) => {
  const authorLikes = blogs.reduce((totals, blog) => {
    totals[blog.author] = (totals[blog.author] || 0) + blog.likes
    return totals
  }, {})

  const author = Object.keys(authorLikes).reduce((best, current) => {
    return authorLikes[current] > authorLikes[best] ? current : best
  })

  return {
    author: author,
    likes: authorLikes[author]
  }
}

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes
}
import { useParams, Link } from 'react-router-dom'
import blogService from '../services/blogs'

const BlogView = ({
  blogs,
  user,
  handleLike,
  removeBlog,
  showNotification
}) => {
  const { id } = useParams()

  const blog = blogs.find(
    blog => (blog.id || blog._id) === id
  )

  if (!blog) {
    return <div>Blog not found</div>
  }

  const isCreator = blog.user?.username === user?.username

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Remove blog "${blog.title}" by ${blog.author}?`
    )

    if (!confirmed) return

    try {
      await blogService.remove(blog.id || blog._id)

      removeBlog(blog.id || blog._id)

      showNotification('Blog removed successfully', 'success')
    } catch {
      showNotification('Removing blog failed', 'error')
    }
  }

  return (
    <div className="blog-details">
      <h2>{blog.title}</h2>

      <p>Author: {blog.author}</p>

      <p>
        URL: <a href={blog.url}>{blog.url}</a>
      </p>

      <p>likes {blog.likes}</p>

      {user && (
        <button onClick={() => handleLike(blog)}>
          like
        </button>
      )}

      <p>
        Added by: {blog.user?.name || blog.user?.username}
      </p>

      {isCreator && (
        <button onClick={handleDelete}>
          remove
        </button>
      )}

      <p>
        <Link to="/">Blogs</Link>
      </p>
    </div>
  )
}

export default BlogView
import { Link } from 'react-router-dom'

const Blog = ({ blog }) => {
  const blogId = blog.id || blog._id

  return (
    <div className="blog">
      <Link to={`/blogs/${blogId}`}>
        <strong>{blog.title}</strong>
      </Link>
      {' '}
      {blog.author}
    </div>
  )
}

export default Blog
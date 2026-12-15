import { useState, useEffect, useRef } from 'react'
import {
  Routes,
  Route,
  Link,
  useNavigate
} from 'react-router-dom'

import {
  AppBar,
  Toolbar,
  Button,
  Typography,
  Box,
  Container
} from '@mui/material'

import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import Togglable from './components/Togglable'
import Notification from './components/Notification'
import BlogView from './components/BlogView'
import Login from './components/Login'

import blogService from './services/blogs'
import loginService from './services/login'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState(null)

  const notificationTimer = useRef(null)

  const navigate = useNavigate()

  useEffect(() => {
    blogService.getAll().then(blogs => {
      setBlogs(blogs)
    })
  }, [])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem(
      'loggedBloglistUser'
    )

    if (loggedUserJSON) {
      const loggedUser = JSON.parse(loggedUserJSON)

      setUser(loggedUser)
      blogService.setToken(loggedUser.token)
    }
  }, [])

  const showNotification = (message, type) => {
    setNotification({ message, type })

    if (notificationTimer.current) {
      clearTimeout(notificationTimer.current)
    }

    notificationTimer.current = setTimeout(() => {
      setNotification(null)
    }, 5000)
  }

  const handleLogin = async event => {
    event.preventDefault()

    try {
      const loggedUser = await loginService.login({
        username,
        password
      })

      window.localStorage.setItem(
        'loggedBloglistUser',
        JSON.stringify(loggedUser)
      )

      blogService.setToken(loggedUser.token)
      setUser(loggedUser)

      setUsername('')
      setPassword('')

      showNotification('Welcome back!', 'success')
      navigate('/')
    } catch {
      showNotification('Wrong username or password', 'error')
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBloglistUser')

    blogService.setToken(null)
    setUser(null)

    showNotification('Logged out successfully', 'success')
    navigate('/')
  }

  const createBlog = async newBlog => {
    try {
      const createdBlog = await blogService.create(newBlog)

      createdBlog.user = user

      setBlogs(blogs.concat(createdBlog))

      showNotification(
        `A new blog "${createdBlog.title}" was added`,
        'success'
      )

      navigate('/')

      return createdBlog
    } catch {
      showNotification('Creating blog failed', 'error')
    }
  }

  const handleLike = async blog => {
    try {
      const updatedBlog = await blogService.update(
        blog.id || blog._id,
        {
          ...blog,
          likes: blog.likes + 1,
          user: blog.user?.id || blog.user?._id
        }
      )

      updatedBlog.user = blog.user

      setBlogs(
        blogs.map(currentBlog =>
          (currentBlog.id || currentBlog._id) ===
          (updatedBlog.id || updatedBlog._id)
            ? updatedBlog
            : currentBlog
        )
      )

      showNotification('Blog liked!', 'success')
    } catch {
      showNotification('Liking blog failed', 'error')
    }
  }

  const removeBlog = async blogId => {
    setBlogs(
      blogs.filter(blog =>
        (blog.id || blog._id) !== blogId
      )
    )

    navigate('/')
  }

  const blogList = () => (
    <div>
      <h2>Blogs</h2>

      {blogs
        .slice()
        .sort((a, b) => b.likes - a.likes)
        .map(blog => (
          <Blog
            key={blog.id || blog._id}
            blog={blog}
          />
        ))}
    </div>
  )

  const loginView = () => (
    <Login
      username={username}
      password={password}
      handleUsernameChange={({ target }) =>
        setUsername(target.value)
      }
      handlePasswordChange={({ target }) =>
        setPassword(target.value)
      }
      handleLogin={handleLogin}
    />
  )

  const createView = () => (
    <div>
      <h2>Create new blog</h2>
      <BlogForm createBlog={createBlog} />
    </div>
  )

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f7fa' }}>
      <AppBar position="static" elevation={2}>
        <Toolbar sx={{ gap: 2 }}>
          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 1, fontWeight: 'bold' }}
          >
            Bloglist
          </Typography>

          <Button
            component={Link}
            to="/"
            color="inherit"
          >
            Blogs
          </Button>

          {user && (
            <>
              <Button
                component={Link}
                to="/create"
                color="inherit"
              >
                Create new blog
              </Button>

              <Typography
                variant="body2"
                sx={{ mx: 1 }}
              >
                {user.name} logged in
              </Typography>

              <Button
                variant="outlined"
                color="inherit"
                onClick={handleLogout}
              >
                Logout
              </Button>
            </>
          )}

          {!user && (
            <Button
              component={Link}
              to="/login"
              color="inherit"
            >
              Login
            </Button>
          )}
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ py: 4 }}>
        <Notification notification={notification} />

        <Routes>
          <Route
            path="/"
            element={user ? blogList() : loginView()}
          />

          <Route
            path="/login"
            element={loginView()}
          />

          <Route
            path="/create"
            element={user ? createView() : loginView()}
          />

          <Route
            path="/blogs/:id"
            element={
              <BlogView
                blogs={blogs}
                user={user}
                handleLike={handleLike}
                removeBlog={removeBlog}
                showNotification={showNotification}
              />
            }
          />
        </Routes>
      </Container>
    </Box>
  )
}

export default App
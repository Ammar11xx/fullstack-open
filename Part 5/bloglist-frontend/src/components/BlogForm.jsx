import { useState } from 'react'
import {
    Box,
    TextField,
    Button,
    Typography,
    Paper
} from '@mui/material'

const BlogForm = ({ createBlog }) => {
    const [title, setTitle] = useState('')
    const [author, setAuthor] = useState('')
    const [url, setUrl] = useState('')

    const addBlog = async event => {
        event.preventDefault()

        const newBlog = {
            title,
            author,
            url
        }

        const createdBlog = await createBlog(newBlog)

        if (createdBlog) {
            setTitle('')
            setAuthor('')
            setUrl('')
        }
    }

    return (
        <Paper
            elevation={4}
            sx={{
                maxWidth: 500,
                margin: '30px auto',
                padding: 4,
                borderRadius: 3
            }}
        >
            <Typography
                variant="h5"
                component="h3"
                sx={{ marginBottom: 3, textAlign: 'center' }}
            >
                Create new blog
            </Typography>

            <Box
                component="form"
                onSubmit={addBlog}
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2
                }}
            >
                <TextField
                    label="title"
                    value={title}
                    onChange={({ target }) => setTitle(target.value)}
                    required
                    fullWidth
                />

                <TextField
                    label="author"
                    value={author}
                    onChange={({ target }) => setAuthor(target.value)}
                    required
                    fullWidth
                />

                <TextField
                    label="url"
                    type="url"
                    value={url}
                    onChange={({ target }) => setUrl(target.value)}
                    required
                    fullWidth
                />

                <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    fullWidth
                >
                    create
                </Button>
            </Box>
        </Paper>
    )
}

export default BlogForm
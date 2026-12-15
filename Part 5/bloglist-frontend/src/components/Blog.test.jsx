import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'

import Blog from './Blog'

const blog = {
    id: '123',
    title: 'React Testing',
    author: 'Ammar',
    url: 'https://react.dev',
    likes: 5,
    user: {
        id: 'user1',
        username: 'ammar_part5',
        name: 'Ammar'
    }
}

test('renders blog title and author', () => {
    render(
        <MemoryRouter>
            <Blog blog={blog} />
        </MemoryRouter>
    )

    expect(
        screen.getByText('React Testing')
    ).toBeInTheDocument()

    expect(
        screen.getByText('Ammar', { exact: true })
    ).toBeInTheDocument()
})

test('blog title links to the blog details page', () => {
    render(
        <MemoryRouter>
            <Blog blog={blog} />
        </MemoryRouter>
    )

    const titleLink = screen.getByRole(
        'link',
        { name: 'React Testing' }
    )

    expect(titleLink).toHaveAttribute('href', '/blogs/123')
})
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogForm from './BlogForm'

test('calls createBlog with correct details', async () => {
  const createBlog = vi.fn().mockResolvedValue({
    title: 'Testing React',
    author: 'Ammar',
    url: 'https://react.dev'
  })

  const user = userEvent.setup()

  render(<BlogForm createBlog={createBlog} />)

  const inputs = screen.getAllByRole('textbox')

  await user.type(inputs[0], 'Testing React')
  await user.type(inputs[1], 'Ammar')
  await user.type(inputs[2], 'https://react.dev')

  const createButton = screen.getByText('create')

  await user.click(createButton)

  expect(createBlog).toHaveBeenCalledTimes(1)

  expect(createBlog).toHaveBeenCalledWith({
    title: 'Testing React',
    author: 'Ammar',
    url: 'https://react.dev'
  })

  await waitFor(() => {
    expect(inputs[0]).toHaveValue('')
    expect(inputs[1]).toHaveValue('')
    expect(inputs[2]).toHaveValue('')
  })
})

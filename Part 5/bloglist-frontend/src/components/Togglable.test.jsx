import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Togglable from './Togglable'

describe('<Togglable />', () => {
  beforeEach(() => {
    render(
      <Togglable buttonLabel="show...">
        <div>togglable content</div>
      </Togglable>
    )
  })

  test('renders its button', () => {
    const button = screen.getByText('show...')

    expect(button).toBeInTheDocument()
  })

  test('children are not displayed at start', () => {
    const element = screen.queryByText('togglable content')

    expect(element).not.toBeInTheDocument()
  })

  test('after clicking the button, children are displayed', async () => {
    const user = userEvent.setup()

    const button = screen.getByText('show...')

    await user.click(button)

    const element = screen.getByText('togglable content')

    expect(element).toBeInTheDocument()
  })

  test('toggled content can be closed', async () => {
    const user = userEvent.setup()

    const button = screen.getByText('show...')

    await user.click(button)

    const cancelButton = screen.getByText('cancel')

    await user.click(cancelButton)

    const element = screen.queryByText('togglable content')

    expect(element).not.toBeInTheDocument()
  })
})

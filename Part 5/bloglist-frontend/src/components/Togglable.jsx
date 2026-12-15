import { useState, useImperativeHandle } from 'react'

const Togglable = ({ buttonLabel, children, ref }) => {
  const [visible, setVisible] = useState(false)

  const toggleVisibility = () => {
    setVisible(!visible)
  }

  const hide = () => {
    setVisible(false)
  }

  useImperativeHandle(ref, () => {
    return {
      hide,
      toggleVisibility
    }
  })

  return (
    <div>
      {!visible && (
        <button onClick={toggleVisibility}>
          {buttonLabel}
        </button>
      )}

      {visible && (
        <div>
          {children}

          <button onClick={hide}>
            cancel
          </button>
        </div>
      )}
    </div>
  )
}

export default Togglable

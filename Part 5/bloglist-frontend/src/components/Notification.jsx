import { Alert, Box } from '@mui/material'

const Notification = ({ notification }) => {
  if (notification === null) {
    return null
  }

  return (
    <Box sx={{ mb: 3 }}>
      <Alert
        severity={
          notification.type === 'success'
            ? 'success'
            : 'error'
        }
        variant="filled"
        sx={{
          borderRadius: 2,
          fontSize: '1rem'
        }}
      >
        {notification.message}
      </Alert>
    </Box>
  )
}

export default Notification
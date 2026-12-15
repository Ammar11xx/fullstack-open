import {
    Box,
    TextField,
    Button,
    Typography,
    Paper
} from '@mui/material'

const Login = ({
    username,
    password,
    handleUsernameChange,
    handlePasswordChange,
    handleLogin
}) => (
    <Paper
        elevation={4}
        sx={{
            maxWidth: 400,
            margin: '40px auto',
            padding: 4,
            borderRadius: 3
        }}
    >
        <Typography
            variant="h5"
            component="h2"
            sx={{ marginBottom: 3, textAlign: 'center' }}
        >
            Log in to application
        </Typography>

        <Box
            component="form"
            onSubmit={handleLogin}
            sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2
            }}
        >
            <TextField
                label="username"
                id="username"
                value={username}
                onChange={handleUsernameChange}
                fullWidth
            />

            <TextField
                label="password"
                id="password"
                type="password"
                value={password}
                onChange={handlePasswordChange}
                fullWidth
            />

            <Button
                type="submit"
                variant="contained"
                fullWidth
                size="large"
            >
                login
            </Button>
        </Box>
    </Paper>
)

export default Login
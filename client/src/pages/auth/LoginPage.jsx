import { Container, Box } from '@mui/material';
import LoginForm from '../../components/auth/LoginForm';

const LoginPage = () => {
  return (
    <Container
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
      }}
    >
      <Box sx={{ width: '100%', maxWidth: 400 }}>
        <LoginForm />
      </Box>
    </Container>
  );
};

export default LoginPage;

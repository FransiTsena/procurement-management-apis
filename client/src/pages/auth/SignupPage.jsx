import { Container, Box } from '@mui/material';
import SignupForm from '../../components/auth/SignupForm';

const SignupPage = () => {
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
        <SignupForm />
      </Box>
    </Container>
  );
};

export default SignupPage;

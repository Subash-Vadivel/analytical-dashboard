import { Navigate } from 'react-router-dom';
import { Flex } from '@sparrowengg/twigs-react';
import { LoginForm } from '../features/auth/components';
import { useAppSelector } from '../app/hooks';

export const LoginPage = () => {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <Flex
      alignItems="center"
      justifyContent="center"
      css={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, $primary900 0%, $primary700 100%)',
      }}
    >
      <LoginForm />
    </Flex>
  );
};

export default LoginPage;

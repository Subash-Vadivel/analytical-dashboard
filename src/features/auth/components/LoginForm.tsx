import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  FormInput,
  Flex,
  Text,
  Heading,
} from '@sparrowengg/twigs-react';
import { useLogin, useRegister } from '../useAuth';

export const LoginForm = () => {
  const navigate = useNavigate();
  const login = useLogin();
  const register = useRegister();
  
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setError('');

    if (!email || !password) {
      setError('Please enter email and password');
      return;
    }

    if (isSignUp && !name) {
      setError('Please enter your name');
      return;
    }

    try {
      if (isSignUp) {
        await register.mutateAsync({ email, name, password });
      } else {
        await login.mutateAsync({ email, password });
      }
      navigate('/');
    } catch {
      setError(isSignUp ? 'Registration failed. Please try again.' : 'Invalid email or password');
    }
  };

  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setError('');
    setName('');
  };

  const isLoading = login.isPending || register.isPending;

  return (
    <Box
      css={{
        width: '100%',
        maxWidth: '400px',
        padding: '$12',
        backgroundColor: '$white900',
        borderRadius: '$xl',
        boxShadow: '$lg',
      }}
    >
      <Heading size="h4" css={{ marginBottom: '$6', textAlign: 'center' }}>
        {isSignUp ? 'Create Account' : 'Sign in to LineBoy'}
      </Heading>
      
      <Flex flexDirection="column" gap="$4">
        {isSignUp && (
          <FormInput
            label="Name"
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
          />
        )}

        <FormInput
          label="Email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
        />
        
        <FormInput
          label="Password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
        />

        {error && (
          <Text css={{ color: '$negative500', fontSize: '$sm' }}>
            {error}
          </Text>
        )}

        <Button
          size="lg"
          loading={isLoading}
          onClick={handleSubmit}
          css={{ width: '100%', marginTop: '$2' }}
        >
          {isSignUp ? 'Sign Up' : 'Sign In'}
        </Button>

        <Flex justifyContent="center" gap="$1" css={{ marginTop: '$2' }}>
          <Text css={{ fontSize: '$sm', color: '$neutral600' }}>
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}
          </Text>
          <Text
            css={{
              fontSize: '$sm',
              color: '$primary600',
              cursor: 'pointer',
              fontWeight: '$medium',
              '&:hover': { textDecoration: 'underline' },
            }}
            onClick={toggleMode}
          >
            {isSignUp ? 'Sign In' : 'Sign Up'}
          </Text>
        </Flex>
      </Flex>
    </Box>
  );
};

export default LoginForm;

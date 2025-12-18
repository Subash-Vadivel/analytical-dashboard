import { useNavigate } from 'react-router-dom';
import { Box, Flex, Text, Button, Avatar } from '@sparrowengg/twigs-react';
import { useAppSelector } from '../../app/hooks';
import { useLogout } from '../../features/auth/useAuth';

export const Header = () => {
  const navigate = useNavigate();
  const logout = useLogout();
  const user = useAppSelector((state) => state.auth.user);

  const handleLogout = async () => {
    await logout.mutateAsync();
    navigate('/login');
  };

  return (
    <Box
      css={{
        height: '64px',
        backgroundColor: '$white900',
        borderBottom: '1px solid $neutral200',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        padding: '0 $6',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}
    >
      <Flex alignItems="center" gap="$4">
        <Flex alignItems="center" gap="$2">
          <Avatar
            size="sm"
            src={user?.avatar}
            name={user?.name || 'User'}
          />
          <Text css={{ fontSize: '$sm', color: '$neutral700' }}>
            {user?.name || user?.email || 'User'}
          </Text>
        </Flex>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLogout}
          loading={logout.isPending}
        >
          Logout
        </Button>
      </Flex>
    </Box>
  );
};

export default Header;

import { useLocation, useNavigate } from 'react-router-dom';
import { Box, Flex, Text, Button } from '@sparrowengg/twigs-react';
import { useSettings } from '../../features/settings/useSettings';

interface NavItem {
  label: string;
  path: string;
  icon: string;
}

const navItems: NavItem[] = [
  { label: 'Home', path: '/', icon: '🏠' },
  { label: 'Dashboards', path: '/dashboards', icon: '📊' },
  { label: 'Settings', path: '/settings', icon: '⚙️' },
];

export const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { sidebarCollapsed, toggleSidebar } = useSettings();

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <Box
      css={{
        width: sidebarCollapsed ? '64px' : '240px',
        height: '100vh',
        backgroundColor: '$black900',
        borderRight: '1px solid $neutral200',
        transition: 'width 0.2s ease',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 100,
      }}
    >
      {/* Logo */}
      <Flex
        alignItems="center"
        justifyContent={sidebarCollapsed ? 'center' : 'space-between'}
        css={{
          padding: '$4',
          borderBottom: '1px solid $neutral200',
          height: '64px',
        }}
      >
        {!sidebarCollapsed && (
          <Text
            css={{
              fontSize: '$xl',
              fontWeight: '$bold',
              color: '$white900',
            }}
          >
            LineBoy
          </Text>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleSidebar}
          css={{ color: '$white900', minWidth: 'auto' }}
        >
          {sidebarCollapsed ? '→' : '←'}
        </Button>
      </Flex>

      {/* Navigation */}
      <Flex flexDirection="column" gap="$1" css={{ padding: '$2', flex: 1 }}>
        {navItems.map((item) => (
          <Box
            key={item.path}
            onClick={() => navigate(item.path)}
            css={{
              display: 'flex',
              alignItems: 'center',
              gap: '$3',
              padding: sidebarCollapsed ? '$3' : '$3 $4',
              borderRadius: '$md',
              cursor: 'pointer',
              backgroundColor: isActive(item.path) ? '$primary500' : 'transparent',
              color: isActive(item.path) ? '$white900' : '$neutral400',
              justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
              '&:hover': {
                backgroundColor: isActive(item.path) ? '$primary500' : '$neutral800',
              },
              transition: 'all 0.15s ease',
            }}
          >
            <Text css={{ fontSize: '$lg' }}>{item.icon}</Text>
            {!sidebarCollapsed && (
              <Text css={{ fontSize: '$sm', fontWeight: '$medium' }}>
                {item.label}
              </Text>
            )}
          </Box>
        ))}
      </Flex>
    </Box>
  );
};

export default Sidebar;

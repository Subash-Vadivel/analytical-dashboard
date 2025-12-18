import { Outlet } from 'react-router-dom';
import { Box } from '@sparrowengg/twigs-react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { useSettings } from '../../features/settings/useSettings';

export const AppLayout = () => {
  const { sidebarCollapsed } = useSettings();

  return (
    <Box css={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <Box
        css={{
          flex: 1,
          marginLeft: sidebarCollapsed ? '64px' : '240px',
          transition: 'margin-left 0.2s ease',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '$neutral50',
        }}
      >
        <Header />
        <Box
          css={{
            flex: 1,
            padding: '$6',
            overflow: 'auto',
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default AppLayout;


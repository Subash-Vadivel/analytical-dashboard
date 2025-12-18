import { useState } from 'react';
import { Box, Flex, Heading, Text, Button } from '@sparrowengg/twigs-react';
import { DashboardList } from '../features/dashboard/components/DashboardList';
import { CreateDashboardModal } from '../features/dashboard/components/CreateDashboardModal';

export const DashboardListPage = () => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <Box>
      <Flex justifyContent="space-between" alignItems="center" css={{ marginBottom: '$6' }}>
        <Box>
          <Heading size="h3">Dashboards</Heading>
          <Text css={{ color: '$neutral600', marginTop: '$1' }}>
            Create and manage your analytics dashboards
          </Text>
        </Box>
        <Button onClick={() => setIsCreateModalOpen(true)}>
          + Create Dashboard
        </Button>
      </Flex>

      <DashboardList />

      <CreateDashboardModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </Box>
  );
};

export default DashboardListPage;


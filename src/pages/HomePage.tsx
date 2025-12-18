import { useState } from 'react';
import { Box, Flex, Heading, Text, Button } from '@sparrowengg/twigs-react';
import { DataSourceList } from '../features/dataSources/components/DataSourceList';
import { UploadWizardModal } from '../features/dataSources/components/uploadWizard/UploadWizardModal';

export const HomePage = () => {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  return (
    <Box>
      <Flex justifyContent="space-between" alignItems="center" css={{ marginBottom: '$6' }}>
        <Box>
          <Heading size="h3">Data Sources</Heading>
          <Text css={{ color: '$neutral600', marginTop: '$1' }}>
            Manage your connected data sources
          </Text>
        </Box>
        <Button onClick={() => setIsUploadModalOpen(true)}>
          + Upload Data Source
        </Button>
      </Flex>

      <DataSourceList />

      <UploadWizardModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
      />
    </Box>
  );
};

export default HomePage;

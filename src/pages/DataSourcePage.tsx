import { useParams, useNavigate } from 'react-router-dom';
import { Box, Flex, Heading, Text, Button } from '@sparrowengg/twigs-react';
import { useAppSelector } from '../app/hooks';
import { DataSourceTable } from '../features/dataSources/components/DataSourceTable';

export const DataSourcePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dataSources = useAppSelector((state) => state.dataSources.dataSources);
  const dataSource = dataSources.find((ds) => ds.id === id);

  if (!dataSource) {
    return (
      <Flex
        alignItems="center"
        justifyContent="center"
        flexDirection="column"
        css={{ height: '400px' }}
      >
        <Text css={{ marginBottom: '$4' }}>Data source not found</Text>
        <Button variant="secondary" onClick={() => navigate('/')}>
          Back to Home
        </Button>
      </Flex>
    );
  }

  return (
    <Box>
      <Flex justifyContent="space-between" alignItems="center" css={{ marginBottom: '$6' }}>
        <Box>
          <Flex alignItems="center" gap="$2">
            <Button variant="ghost" size="sm" onClick={() => navigate('/')}>
              ← Back
            </Button>
            <Heading size="h3">{dataSource.name}</Heading>
          </Flex>
          <Text css={{ color: '$neutral600', marginTop: '$1', marginLeft: '$10' }}>
            {dataSource.rowCount.toLocaleString()} rows • {dataSource.columns.length} columns • {dataSource.fileType.toUpperCase()}
          </Text>
        </Box>
      </Flex>

      <Box
        css={{
          backgroundColor: '$white900',
          borderRadius: '$lg',
          border: '1px solid $neutral200',
          overflow: 'hidden',
        }}
      >
        <DataSourceTable dataSource={dataSource} />
      </Box>
    </Box>
  );
};

export default DataSourcePage;


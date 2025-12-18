import { useNavigate } from 'react-router-dom';
import { Box, Flex, Text, Button } from '@sparrowengg/twigs-react';
import type { DataSource } from '../../../types';

interface DataSourceCardProps {
  dataSource: DataSource;
  onDelete: (id: string) => void;
}

export const DataSourceCard = ({ dataSource, onDelete }: DataSourceCardProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/datasource/${dataSource.id}`);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this data source?')) {
      onDelete(dataSource.id);
    }
  };

  return (
    <Box
      onClick={handleClick}
      css={{
        backgroundColor: '$white900',
        borderRadius: '$lg',
        border: '1px solid $neutral200',
        padding: '$5',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        '&:hover': {
          borderColor: '$primary500',
          boxShadow: '$md',
          transform: 'translateY(-2px)',
        },
      }}
    >
      <Flex justifyContent="space-between" alignItems="flex-start">
        <Box css={{ flex: 1 }}>
          <Text
            css={{
              fontSize: '$lg',
              fontWeight: '$semibold',
              color: '$neutral900',
              marginBottom: '$2',
            }}
          >
            {dataSource.name}
          </Text>
          <Text css={{ fontSize: '$sm', color: '$neutral500', marginBottom: '$3' }}>
            {dataSource.fileName}
          </Text>
        </Box>
        <Button
          size="sm"
          variant="ghost"
          onClick={handleDelete}
          css={{ '&:hover': { backgroundColor: '$negative100' } }}
        >
          🗑️
        </Button>
      </Flex>

      <Flex gap="$4" css={{ marginTop: '$3' }}>
        <Box
          css={{
            padding: '$2 $3',
            backgroundColor: '$neutral100',
            borderRadius: '$md',
          }}
        >
          <Text css={{ fontSize: '$xs', color: '$neutral600' }}>
            {dataSource.rowCount.toLocaleString()} rows
          </Text>
        </Box>
        <Box
          css={{
            padding: '$2 $3',
            backgroundColor: '$neutral100',
            borderRadius: '$md',
          }}
        >
          <Text css={{ fontSize: '$xs', color: '$neutral600' }}>
            {dataSource.columns.length} columns
          </Text>
        </Box>
        <Box
          css={{
            padding: '$2 $3',
            backgroundColor: dataSource.fileType === 'csv' ? '$success100' : '$primary100',
            borderRadius: '$md',
          }}
        >
          <Text
            css={{
              fontSize: '$xs',
              color: dataSource.fileType === 'csv' ? '$success700' : '$primary700',
              fontWeight: '$medium',
            }}
          >
            {dataSource.fileType.toUpperCase()}
          </Text>
        </Box>
      </Flex>
    </Box>
  );
};

export default DataSourceCard;

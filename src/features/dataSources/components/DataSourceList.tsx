import { Grid, Text, Flex } from '@sparrowengg/twigs-react';
import { useAppSelector, useAppDispatch } from '../../../app/hooks';
import { DataSourceCard } from './DataSourceCard';
import { deleteDataSource } from '../dataSourcesSlice';

export const DataSourceList = () => {
  const dispatch = useAppDispatch();
  const dataSources = useAppSelector((state) => state.dataSources.dataSources);

  const handleDelete = (id: string) => {
    dispatch(deleteDataSource(id));
  };

  if (dataSources.length === 0) {
    return (
      <Flex
        alignItems="center"
        justifyContent="center"
        flexDirection="column"
        css={{
          height: '300px',
          backgroundColor: '$white900',
          borderRadius: '$lg',
          border: '2px dashed $neutral300',
        }}
      >
        <Text css={{ fontSize: '$xl', marginBottom: '$2' }}>📊</Text>
        <Text css={{ color: '$neutral500' }}>
          No data sources yet. Upload your first CSV or XLSX file.
        </Text>
      </Flex>
    );
  }

  return (
    <Grid
      css={{
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '$4',
      }}
    >
      {dataSources.map((dataSource) => (
        <DataSourceCard
          key={dataSource.id}
          dataSource={dataSource}
          onDelete={handleDelete}
        />
      ))}
    </Grid>
  );
};

export default DataSourceList;

import { Box, Text } from '@sparrowengg/twigs-react';
import type { DataSource } from '../../../../types';

interface DataSourceSelectProps {
  dataSources: DataSource[];
  value: string;
  onChange: (id: string) => void;
}

export const DataSourceSelect = ({ dataSources, value, onChange }: DataSourceSelectProps) => {
  return (
    <Box>
      <Text css={{ fontSize: '$sm', fontWeight: '$medium', marginBottom: '$2' }}>
        Data Source
      </Text>
      <Box
        as="select"
        value={value}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onChange(e.target.value)}
        css={{
          width: '100%',
          padding: '$3',
          borderRadius: '$md',
          border: '1px solid $neutral300',
          fontSize: '$sm',
          backgroundColor: '$white900',
          cursor: 'pointer',
          '&:focus': {
            outline: 'none',
            borderColor: '$primary500',
          },
        }}
      >
        <option value="">Select a data source</option>
        {dataSources.map((ds) => (
          <option key={ds.id} value={ds.id}>
            {ds.name} ({ds.rowCount} rows)
          </option>
        ))}
      </Box>
      {dataSources.length === 0 && (
        <Text css={{ fontSize: '$xs', color: '$neutral500', marginTop: '$2' }}>
          No data sources available. Upload a CSV or XLSX file first.
        </Text>
      )}
    </Box>
  );
};

export default DataSourceSelect;

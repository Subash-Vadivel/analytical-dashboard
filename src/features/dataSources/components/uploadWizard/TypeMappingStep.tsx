import { Box, Flex, Text, Button, FormInput } from '@sparrowengg/twigs-react';
import type { ColumnSchema, ColumnType } from '../../../../types';
import { ColumnTypeSelector } from './ColumnTypeSelector';

interface TypeMappingStepProps {
  columns: ColumnSchema[];
  sampleData: Record<string, unknown>[];
  dataSourceName: string;
  onNameChange: (name: string) => void;
  onTypeChange: (columnName: string, type: ColumnType) => void;
  onBack: () => void;
  onComplete: () => void;
}

export const TypeMappingStep = ({
  columns,
  sampleData,
  dataSourceName,
  onNameChange,
  onTypeChange,
  onBack,
  onComplete,
}: TypeMappingStepProps) => {
  return (
    <Box>
      <Box css={{ marginBottom: '$6' }}>
        <FormInput
          label="Data Source Name"
          value={dataSourceName}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => onNameChange(e.target.value)}
          placeholder="Enter a name for this data source"
        />
      </Box>

      <Text css={{ fontWeight: '$semibold', marginBottom: '$3' }}>
        Column Configuration
      </Text>
      <Text css={{ fontSize: '$sm', color: '$neutral600', marginBottom: '$4' }}>
        Review and adjust the detected column types. These types will be used for
        filtering and aggregations in widgets.
      </Text>

      <Box
        css={{
          border: '1px solid $neutral200',
          borderRadius: '$lg',
          overflow: 'hidden',
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th
                style={{
                  padding: '10px 14px',
                  textAlign: 'left',
                  backgroundColor: '#f8f9fa',
                  borderBottom: '1px solid #e9ecef',
                  fontWeight: 600,
                  fontSize: '12px',
                  width: '30%',
                }}
              >
                Column Name
              </th>
              <th
                style={{
                  padding: '10px 14px',
                  textAlign: 'left',
                  backgroundColor: '#f8f9fa',
                  borderBottom: '1px solid #e9ecef',
                  fontWeight: 600,
                  fontSize: '12px',
                  width: '25%',
                }}
              >
                Type
              </th>
              <th
                style={{
                  padding: '10px 14px',
                  textAlign: 'left',
                  backgroundColor: '#f8f9fa',
                  borderBottom: '1px solid #e9ecef',
                  fontWeight: 600,
                  fontSize: '12px',
                }}
              >
                Sample Values
              </th>
            </tr>
          </thead>
          <tbody>
            {columns.map((col) => (
              <tr key={col.name}>
                <td
                  style={{
                    padding: '10px 14px',
                    borderBottom: '1px solid #e9ecef',
                    fontSize: '13px',
                    fontWeight: 500,
                  }}
                >
                  {col.name}
                </td>
                <td
                  style={{
                    padding: '10px 14px',
                    borderBottom: '1px solid #e9ecef',
                  }}
                >
                  <ColumnTypeSelector
                    value={col.type}
                    onChange={(type) => onTypeChange(col.name, type)}
                  />
                </td>
                <td
                  style={{
                    padding: '10px 14px',
                    borderBottom: '1px solid #e9ecef',
                    fontSize: '12px',
                    color: '#6c757d',
                  }}
                >
                  {sampleData
                    .slice(0, 3)
                    .map((row) => row[col.name])
                    .filter((v) => v !== null && v !== undefined)
                    .map((v) => String(v))
                    .join(', ')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Box>

      <Flex justifyContent="space-between" css={{ marginTop: '$6' }}>
        <Button variant="secondary" onClick={onBack}>
          ← Back
        </Button>
        <Button onClick={onComplete} disabled={!dataSourceName.trim()}>
          Create Data Source
        </Button>
      </Flex>
    </Box>
  );
};

export default TypeMappingStep;

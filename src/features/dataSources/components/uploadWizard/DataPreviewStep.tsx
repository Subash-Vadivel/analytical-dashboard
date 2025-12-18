import { Box, Flex, Text, Button } from '@sparrowengg/twigs-react';
import type { ColumnSchema } from '../../../../types';

interface DataPreviewStepProps {
  data: Record<string, unknown>[];
  columns: ColumnSchema[];
  totalRows: number;
  onBack: () => void;
  onConfirm: () => void;
}

export const DataPreviewStep = ({
  data,
  columns,
  totalRows,
  onBack,
  onConfirm,
}: DataPreviewStepProps) => {
  return (
    <Box>
      <Text css={{ marginBottom: '$4', color: '$neutral600' }}>
        Showing first {data.length} of {totalRows.toLocaleString()} rows
      </Text>

      <Box
        css={{
          border: '1px solid $neutral200',
          borderRadius: '$lg',
          overflow: 'auto',
          maxHeight: '400px',
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.name}
                  style={{
                    padding: '10px 14px',
                    textAlign: 'left',
                    backgroundColor: '#f8f9fa',
                    borderBottom: '1px solid #e9ecef',
                    fontWeight: 600,
                    fontSize: '12px',
                    color: '#495057',
                    whiteSpace: 'nowrap',
                    position: 'sticky',
                    top: 0,
                  }}
                >
                  <Flex flexDirection="column" gap="$1">
                    <span>{col.name}</span>
                    <Text
                      css={{
                        fontSize: '$xs',
                        color: '$neutral500',
                        fontWeight: '$normal',
                      }}
                    >
                      {col.type}
                    </Text>
                  </Flex>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {columns.map((col) => (
                  <td
                    key={col.name}
                    style={{
                      padding: '8px 14px',
                      fontSize: '12px',
                      color: '#495057',
                      borderBottom: '1px solid #e9ecef',
                      maxWidth: '200px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {row[col.name] !== null && row[col.name] !== undefined
                      ? String(row[col.name])
                      : '-'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Box>

      <Flex justifyContent="space-between" css={{ marginTop: '$6' }}>
        <Button variant="secondary" onClick={onBack}>
          ← Back
        </Button>
        <Button onClick={onConfirm}>
          Continue to Column Types →
        </Button>
      </Flex>
    </Box>
  );
};

export default DataPreviewStep;

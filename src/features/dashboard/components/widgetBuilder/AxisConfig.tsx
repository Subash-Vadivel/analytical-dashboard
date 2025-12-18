import { Box, Text } from '@sparrowengg/twigs-react';
import type { ColumnSchema } from '../../../../types';

interface AxisConfigProps {
  label: string;
  columns: ColumnSchema[];
  value: string;
  onChange: (value: string) => void;
}

export const AxisConfig = ({ label, columns, value, onChange }: AxisConfigProps) => {
  return (
    <Box>
      <Text css={{ fontSize: '$sm', fontWeight: '$medium', marginBottom: '$2' }}>
        {label}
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
        <option value="">Select column</option>
        {columns.map((col) => (
          <option key={col.name} value={col.name}>
            {col.name} ({col.type})
          </option>
        ))}
      </Box>
    </Box>
  );
};

export default AxisConfig;

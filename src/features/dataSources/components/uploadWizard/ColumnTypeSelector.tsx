import { Box } from '@sparrowengg/twigs-react';
import type { ColumnType } from '../../../../types';

interface ColumnTypeSelectorProps {
  value: ColumnType;
  onChange: (type: ColumnType) => void;
}

const columnTypes: { value: ColumnType; label: string }[] = [
  { value: 'string', label: 'Text' },
  { value: 'number', label: 'Number' },
  { value: 'date', label: 'Date' },
  { value: 'boolean', label: 'Boolean' },
];

export const ColumnTypeSelector = ({ value, onChange }: ColumnTypeSelectorProps) => {
  return (
    <Box
      as="select"
      value={value}
      onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
        onChange(e.target.value as ColumnType)
      }
      css={{
        padding: '$2 $3',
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
      {columnTypes.map((type) => (
        <option key={type.value} value={type.value}>
          {type.label}
        </option>
      ))}
    </Box>
  );
};

export default ColumnTypeSelector;

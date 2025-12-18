import { Box, Text } from '@sparrowengg/twigs-react';
import type { AggregationType } from '../../../../types/widget';

interface AggregationSelectProps {
  value: AggregationType;
  onChange: (value: AggregationType) => void;
}

const aggregations: { value: AggregationType; label: string }[] = [
  { value: 'SUM', label: 'Sum' },
  { value: 'AVG', label: 'Average' },
  { value: 'COUNT', label: 'Count' },
  { value: 'MIN', label: 'Minimum' },
  { value: 'MAX', label: 'Maximum' },
  { value: 'NONE', label: 'No Aggregation' },
];

export const AggregationSelect = ({ value, onChange }: AggregationSelectProps) => {
  return (
    <Box>
      <Text css={{ fontSize: '$sm', fontWeight: '$medium', marginBottom: '$2' }}>
        Aggregation
      </Text>
      <Box
        as="select"
        value={value}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
          onChange(e.target.value as AggregationType)
        }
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
        {aggregations.map((agg) => (
          <option key={agg.value} value={agg.value}>
            {agg.label}
          </option>
        ))}
      </Box>
    </Box>
  );
};

export default AggregationSelect;

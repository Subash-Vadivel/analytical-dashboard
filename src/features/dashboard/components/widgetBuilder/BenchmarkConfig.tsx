import { Box, Flex, Text, FormInput, Checkbox } from '@sparrowengg/twigs-react';
import { useState } from 'react';

interface BenchmarkConfigProps {
  value?: number;
  onChange: (value: number | undefined) => void;
}

export const BenchmarkConfig = ({ value, onChange }: BenchmarkConfigProps) => {
  const [enabled, setEnabled] = useState(value !== undefined);

  const handleToggle = () => {
    if (enabled) {
      onChange(undefined);
    }
    setEnabled(!enabled);
  };

  return (
    <Box>
      <Flex alignItems="center" gap="$2" css={{ marginBottom: '$2' }}>
        <Checkbox
          checked={enabled}
          onChange={handleToggle}
          id="benchmark-checkbox"
        />
        <Text
          as="label"
          htmlFor="benchmark-checkbox"
          css={{ fontSize: '$sm', fontWeight: '$medium', cursor: 'pointer' }}
        >
          Add Benchmark Line
        </Text>
      </Flex>

      {enabled && (
        <FormInput
          type="number"
          value={value ?? ''}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value ? Number(e.target.value) : undefined)}
          placeholder="Enter benchmark value"
          css={{ marginTop: '$2' }}
        />
      )}
    </Box>
  );
};

export default BenchmarkConfig;

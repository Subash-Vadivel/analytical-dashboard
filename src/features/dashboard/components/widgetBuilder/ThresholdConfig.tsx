import { Box, Flex, Text, Button, FormInput } from '@sparrowengg/twigs-react';
import type { Threshold } from '../../../../types/widget';

interface ThresholdConfigProps {
  thresholds: Threshold[];
  onChange: (thresholds: Threshold[]) => void;
}

const defaultColors = ['#22c55e', '#eab308', '#ef4444'];

export const ThresholdConfig = ({ thresholds, onChange }: ThresholdConfigProps) => {
  const addThreshold = () => {
    onChange([
      ...thresholds,
      {
        value: 0,
        color: defaultColors[thresholds.length % defaultColors.length],
        label: '',
      },
    ]);
  };

  const updateThreshold = (index: number, updates: Partial<Threshold>) => {
    const updated = [...thresholds];
    updated[index] = { ...updated[index], ...updates };
    onChange(updated);
  };

  const removeThreshold = (index: number) => {
    onChange(thresholds.filter((_, i) => i !== index));
  };

  return (
    <Box>
      <Flex alignItems="center" justifyContent="space-between" css={{ marginBottom: '$2' }}>
        <Text css={{ fontSize: '$sm', fontWeight: '$medium' }}>Color Thresholds</Text>
        <Button size="sm" variant="ghost" onClick={addThreshold}>
          + Add Threshold
        </Button>
      </Flex>

      <Text css={{ fontSize: '$xs', color: '$neutral500', marginBottom: '$2' }}>
        Values above threshold will use the specified color
      </Text>

      {thresholds.length === 0 ? (
        <Text css={{ fontSize: '$xs', color: '$neutral500' }}>
          No thresholds configured
        </Text>
      ) : (
        <Flex flexDirection="column" gap="$2">
          {thresholds.map((threshold, index) => (
            <Flex key={index} gap="$2" alignItems="center">
              <FormInput
                type="number"
                value={threshold.value}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  updateThreshold(index, { value: Number(e.target.value) })
                }
                placeholder="Value"
                css={{ flex: 1 }}
              />

              <input
                type="color"
                value={threshold.color}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateThreshold(index, { color: e.target.value })}
                style={{
                  width: '40px',
                  height: '36px',
                  padding: '2px',
                  border: '1px solid #e9ecef',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              />

              <Button
                size="sm"
                variant="ghost"
                onClick={() => removeThreshold(index)}
              >
                ×
              </Button>
            </Flex>
          ))}
        </Flex>
      )}
    </Box>
  );
};

export default ThresholdConfig;

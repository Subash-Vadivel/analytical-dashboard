import { Box, Grid, Text } from '@sparrowengg/twigs-react';
import type { ChartType, Threshold } from '../../../../types/widget';
import { ChartPreviewCard } from './ChartPreviewCard';

interface ChartPreviewGridProps {
  data: Record<string, unknown>[];
  xKey: string;
  yKey: string;
  benchmark?: number;
  thresholds?: Threshold[];
  selectedType: ChartType;
  onSelect: (type: ChartType) => void;
}

const chartTypes: { type: ChartType; label: string; icon: string }[] = [
  { type: 'bar', label: 'Bar Chart', icon: '📊' },
  { type: 'line', label: 'Line Chart', icon: '📈' },
  { type: 'area', label: 'Area Chart', icon: '📉' },
  { type: 'pie', label: 'Pie Chart', icon: '🥧' },
];

export const ChartPreviewGrid = ({
  data,
  xKey,
  yKey,
  benchmark,
  thresholds,
  selectedType,
  onSelect,
}: ChartPreviewGridProps) => {
  return (
    <Box>
      <Text css={{ fontSize: '$sm', fontWeight: '$medium', marginBottom: '$3' }}>
        Select Chart Type
      </Text>
      <Grid
        css={{
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '$4',
        }}
      >
        {chartTypes.map(({ type, label, icon }) => (
          <ChartPreviewCard
            key={type}
            type={type}
            label={label}
            icon={icon}
            data={data}
            xKey={xKey}
            yKey={yKey}
            benchmark={benchmark}
            thresholds={thresholds}
            isSelected={selectedType === type}
            onClick={() => onSelect(type)}
          />
        ))}
      </Grid>
    </Box>
  );
};

export default ChartPreviewGrid;

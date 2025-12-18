import { Box, Flex, Text } from '@sparrowengg/twigs-react';
import type { ChartType, Threshold } from '../../../../types/widget';
import { BarChart, LineChart, PieChart, AreaChart } from '../charts';

interface ChartPreviewCardProps {
  type: ChartType;
  label: string;
  icon: string;
  data: Record<string, unknown>[];
  xKey: string;
  yKey: string;
  benchmark?: number;
  thresholds?: Threshold[];
  isSelected: boolean;
  onClick: () => void;
}

export const ChartPreviewCard = ({
  type,
  label,
  icon,
  data,
  xKey,
  yKey,
  benchmark,
  thresholds,
  isSelected,
  onClick,
}: ChartPreviewCardProps) => {
  const chartProps = { data, xKey, yKey, benchmark, thresholds };

  const renderChart = () => {
    switch (type) {
      case 'bar':
        return <BarChart {...chartProps} />;
      case 'line':
        return <LineChart {...chartProps} />;
      case 'area':
        return <AreaChart {...chartProps} />;
      case 'pie':
        return <PieChart data={data} nameKey={xKey} valueKey={yKey} />;
      default:
        return null;
    }
  };

  return (
    <Box
      onClick={onClick}
      css={{
        backgroundColor: '$white900',
        borderRadius: '$lg',
        border: isSelected ? '2px solid $primary500' : '1px solid $neutral200',
        padding: '$3',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        '&:hover': {
          borderColor: '$primary400',
          boxShadow: '$sm',
        },
      }}
    >
      <Flex alignItems="center" gap="$2" css={{ marginBottom: '$3' }}>
        <Text css={{ fontSize: '$lg' }}>{icon}</Text>
        <Text
          css={{
            fontSize: '$sm',
            fontWeight: '$medium',
            color: isSelected ? '$primary600' : '$neutral700',
          }}
        >
          {label}
        </Text>
        {isSelected && (
          <Box
            css={{
              marginLeft: 'auto',
              padding: '$1 $2',
              backgroundColor: '$primary100',
              borderRadius: '$full',
            }}
          >
            <Text css={{ fontSize: '$xs', color: '$primary700' }}>Selected</Text>
          </Box>
        )}
      </Flex>

      <Box css={{ height: '150px' }}>{renderChart()}</Box>
    </Box>
  );
};

export default ChartPreviewCard;

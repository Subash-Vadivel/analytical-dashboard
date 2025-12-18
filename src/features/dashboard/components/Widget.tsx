import { Box, Flex, Text, Button } from '@sparrowengg/twigs-react';
import type { Widget as WidgetType } from '../../../types/widget';
import { useAppSelector, useAppDispatch } from '../../../app/hooks';
import { removeWidget } from '../dashboardSlice';
import { BarChart, LineChart, PieChart, AreaChart } from './charts';
import { applyWidgetConfig } from '../../../utils/dataTransform';

interface WidgetProps {
  widget: WidgetType;
}

export const Widget = ({ widget }: WidgetProps) => {
  const dispatch = useAppDispatch();
  const dataSources = useAppSelector((state) => state.dataSources.dataSources);
  const dataSource = dataSources.find((ds) => ds.id === widget.config.dataSourceId);

  const handleDelete = () => {
    if (confirm('Are you sure you want to remove this widget?')) {
      dispatch(removeWidget(widget.id));
    }
  };

  const chartData = dataSource ? applyWidgetConfig(dataSource.data, widget.config) : [];

  const renderChart = () => {
    if (!dataSource || chartData.length === 0) {
      return (
        <Flex
          alignItems="center"
          justifyContent="center"
          css={{ height: '100%', color: '$neutral500' }}
        >
          No data available
        </Flex>
      );
    }

    const chartProps = {
      data: chartData,
      xKey: widget.config.xAxis,
      yKey: 'value',
      benchmark: widget.config.benchmark,
      thresholds: widget.config.thresholds,
    };

    switch (widget.config.chartType) {
      case 'bar':
        return <BarChart {...chartProps} />;
      case 'line':
        return <LineChart {...chartProps} />;
      case 'pie':
        return <PieChart data={chartData} nameKey={widget.config.xAxis} valueKey="value" />;
      case 'area':
        return <AreaChart {...chartProps} />;
      default:
        return <BarChart {...chartProps} />;
    }
  };

  return (
    <Box
      css={{
        height: '100%',
        backgroundColor: '$white900',
        borderRadius: '$lg',
        border: '1px solid $neutral200',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <Flex
        alignItems="center"
        justifyContent="space-between"
        className="widget-drag-handle"
        css={{
          padding: '$3 $4',
          borderBottom: '1px solid $neutral200',
          cursor: 'grab',
          backgroundColor: '$neutral50',
          '&:active': { cursor: 'grabbing' },
        }}
      >
        <Text css={{ fontWeight: '$semibold', fontSize: '$sm' }}>
          {widget.config.title || `${widget.config.yAxis} by ${widget.config.xAxis}`}
        </Text>
        <Button
          size="sm"
          variant="ghost"
          onClick={handleDelete}
          css={{
            fontSize: '$lg',
            '&:hover': { backgroundColor: '$negative100', color: '$negative600' },
          }}
        >
          ×
        </Button>
      </Flex>

      {/* Chart */}
      <Box css={{ flex: 1, padding: '$3', minHeight: 0 }}>
        {renderChart()}
      </Box>
    </Box>
  );
};

export default Widget;

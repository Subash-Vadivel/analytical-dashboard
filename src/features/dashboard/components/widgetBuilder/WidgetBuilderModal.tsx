import { useState, useMemo } from 'react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  Box,
  Flex,
  Text,
  Button,
} from '@sparrowengg/twigs-react';
import { DataSourceSelect } from './DataSourceSelect';
import { AxisConfig } from './AxisConfig';
import { AggregationSelect } from './AggregationSelect';
import { FilterBuilder } from './FilterBuilder';
import { BenchmarkConfig } from './BenchmarkConfig';
import { ThresholdConfig } from './ThresholdConfig';
import { ChartPreviewGrid } from './ChartPreviewGrid';
import { useAppSelector, useAppDispatch } from '../../../../app/hooks';
import { addWidget } from '../../dashboardSlice';
import type {
  WidgetConfig,
  ChartType,
  AggregationType,
  WidgetFilter,
  Threshold,
} from '../../../../types/widget';
import { applyWidgetConfig } from '../../../../utils/dataTransform';

interface WidgetBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  dashboardId: string;
}

export const WidgetBuilderModal = ({ isOpen, onClose }: WidgetBuilderModalProps) => {
  const dispatch = useAppDispatch();
  const dataSources = useAppSelector((state) => state.dataSources.dataSources);

  const [dataSourceId, setDataSourceId] = useState('');
  const [xAxis, setXAxis] = useState('');
  const [yAxis, setYAxis] = useState('');
  const [aggregation, setAggregation] = useState<AggregationType>('SUM');
  const [filters, setFilters] = useState<WidgetFilter[]>([]);
  const [benchmark, setBenchmark] = useState<number | undefined>();
  const [thresholds, setThresholds] = useState<Threshold[]>([]);
  const [selectedChartType, setSelectedChartType] = useState<ChartType>('bar');
  const [title, setTitle] = useState('');

  const selectedDataSource = dataSources.find((ds) => ds.id === dataSourceId);

  const numericColumns = useMemo(
    () => selectedDataSource?.columns.filter((c) => c.type === 'number') || [],
    [selectedDataSource]
  );

  const allColumns = selectedDataSource?.columns || [];

  const previewData = useMemo(() => {
    if (!selectedDataSource || !xAxis || !yAxis) return [];
    
    const config: WidgetConfig = {
      dataSourceId,
      xAxis,
      yAxis,
      aggregation,
      filters,
      chartType: selectedChartType,
    };

    return applyWidgetConfig(selectedDataSource.data, config);
  }, [selectedDataSource, xAxis, yAxis, aggregation, filters, dataSourceId, selectedChartType]);

  const canAddWidget = dataSourceId && xAxis && yAxis && previewData.length > 0;

  const handleAddWidget = () => {
    if (!canAddWidget) return;

    const widgetId = `widget-${Date.now()}`;
    
    const config: WidgetConfig = {
      dataSourceId,
      xAxis,
      yAxis,
      aggregation,
      filters,
      benchmark,
      thresholds: thresholds.length > 0 ? thresholds : undefined,
      chartType: selectedChartType,
      title: title || undefined,
    };

    dispatch(
      addWidget({
        id: widgetId,
        config,
        layout: {
          i: widgetId,
          x: 0,
          y: Infinity, // Puts it at the bottom
          w: 4,
          h: 3,
          minW: 2,
          minH: 2,
        },
      })
    );

    handleClose();
  };

  const handleClose = () => {
    setDataSourceId('');
    setXAxis('');
    setYAxis('');
    setAggregation('SUM');
    setFilters([]);
    setBenchmark(undefined);
    setThresholds([]);
    setSelectedChartType('bar');
    setTitle('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent
        css={{
          maxWidth: '1100px',
          maxHeight: '90vh',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <DialogTitle>Add Widget</DialogTitle>

        <Flex gap="$6" css={{ flex: 1, overflow: 'hidden', marginTop: '$4' }}>
          {/* Left Panel - Configuration */}
          <Box
            css={{
              width: '350px',
              flexShrink: 0,
              overflow: 'auto',
              paddingRight: '$4',
              borderRight: '1px solid $neutral200',
            }}
          >
            <Flex flexDirection="column" gap="$5">
              {/* Data Source Selection */}
              <DataSourceSelect
                dataSources={dataSources}
                value={dataSourceId}
                onChange={(id) => {
                  setDataSourceId(id);
                  setXAxis('');
                  setYAxis('');
                }}
              />

              {/* Axis Configuration */}
              {selectedDataSource && (
                <>
                  <AxisConfig
                    label="X-Axis (Category)"
                    columns={allColumns}
                    value={xAxis}
                    onChange={setXAxis}
                  />

                  <AxisConfig
                    label="Y-Axis (Value)"
                    columns={numericColumns}
                    value={yAxis}
                    onChange={setYAxis}
                  />

                  <AggregationSelect
                    value={aggregation}
                    onChange={setAggregation}
                  />

                  <FilterBuilder
                    columns={allColumns}
                    filters={filters}
                    onChange={setFilters}
                  />

                  <BenchmarkConfig
                    value={benchmark}
                    onChange={setBenchmark}
                  />

                  <ThresholdConfig
                    thresholds={thresholds}
                    onChange={setThresholds}
                  />
                </>
              )}
            </Flex>
          </Box>

          {/* Right Panel - Chart Preview */}
          <Box css={{ flex: 1, overflow: 'auto' }}>
            {!dataSourceId ? (
              <Flex
                alignItems="center"
                justifyContent="center"
                css={{ height: '100%', color: '$neutral500' }}
              >
                <Text>Select a data source to preview charts</Text>
              </Flex>
            ) : !xAxis || !yAxis ? (
              <Flex
                alignItems="center"
                justifyContent="center"
                css={{ height: '100%', color: '$neutral500' }}
              >
                <Text>Configure X and Y axis to see chart previews</Text>
              </Flex>
            ) : (
              <ChartPreviewGrid
                data={previewData}
                xKey={xAxis}
                yKey="value"
                benchmark={benchmark}
                thresholds={thresholds}
                selectedType={selectedChartType}
                onSelect={setSelectedChartType}
              />
            )}
          </Box>
        </Flex>

        {/* Footer */}
        <Flex justifyContent="flex-end" gap="$3" css={{ marginTop: '$4', paddingTop: '$4', borderTop: '1px solid $neutral200' }}>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button onClick={handleAddWidget} disabled={!canAddWidget}>
            Add to Dashboard
          </Button>
        </Flex>
      </DialogContent>
    </Dialog>
  );
};

export default WidgetBuilderModal;

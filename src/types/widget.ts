export type AggregationType = 'SUM' | 'AVG' | 'COUNT' | 'MIN' | 'MAX' | 'NONE';
export type ChartType = 'bar' | 'line' | 'pie' | 'area';
export type FilterOperator = 'eq' | 'neq' | 'gt' | 'lt' | 'gte' | 'lte' | 'contains';

export interface WidgetFilter {
  id: string;
  column: string;
  operator: FilterOperator;
  value: string | number;
}

export interface Threshold {
  value: number;
  color: string;
  label?: string;
}

export interface WidgetConfig {
  dataSourceId: string;
  xAxis: string;
  yAxis: string;
  aggregation: AggregationType;
  filters: WidgetFilter[];
  benchmark?: number;
  thresholds?: Threshold[];
  chartType: ChartType;
  title?: string;
}

export interface Widget {
  id: string;
  config: WidgetConfig;
  layout: WidgetLayout;
}

export interface WidgetLayout {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
  minW?: number;
  minH?: number;
}


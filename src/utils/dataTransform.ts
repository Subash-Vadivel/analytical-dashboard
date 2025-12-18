import type { WidgetConfig, WidgetFilter, AggregationType } from '../types/widget';

/**
 * Apply widget configuration to raw data
 * Handles filtering, grouping, and aggregation
 */
export const applyWidgetConfig = (
  data: Record<string, unknown>[],
  config: WidgetConfig
): Record<string, unknown>[] => {
  // Apply filters
  const filteredData = applyFilters(data, config.filters);

  // Group by X-axis and aggregate Y-axis
  const groupedData = groupAndAggregate(
    filteredData,
    config.xAxis,
    config.yAxis,
    config.aggregation
  );

  return groupedData;
};

/**
 * Apply filters to data
 */
const applyFilters = (
  data: Record<string, unknown>[],
  filters: WidgetFilter[]
): Record<string, unknown>[] => {
  if (!filters || filters.length === 0) return data;

  return data.filter((row) => {
    return filters.every((filter) => {
      const value = row[filter.column];
      const filterValue = filter.value;

      switch (filter.operator) {
        case 'eq':
          return value == filterValue;
        case 'neq':
          return value != filterValue;
        case 'gt':
          return Number(value) > Number(filterValue);
        case 'lt':
          return Number(value) < Number(filterValue);
        case 'gte':
          return Number(value) >= Number(filterValue);
        case 'lte':
          return Number(value) <= Number(filterValue);
        case 'contains':
          return String(value).toLowerCase().includes(String(filterValue).toLowerCase());
        default:
          return true;
      }
    });
  });
};

/**
 * Group data by a key and aggregate values
 */
const groupAndAggregate = (
  data: Record<string, unknown>[],
  groupKey: string,
  valueKey: string,
  aggregation: AggregationType
): Record<string, unknown>[] => {
  if (aggregation === 'NONE') {
    // No aggregation - just return data with renamed value key
    return data.map((row) => ({
      [groupKey]: row[groupKey],
      value: Number(row[valueKey]) || 0,
    }));
  }

  // Group data
  const groups = new Map<string, number[]>();
  
  data.forEach((row) => {
    const key = String(row[groupKey]);
    const value = Number(row[valueKey]) || 0;
    
    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key)!.push(value);
  });

  // Aggregate
  const result: Record<string, unknown>[] = [];
  
  groups.forEach((values, key) => {
    let aggregatedValue: number;

    switch (aggregation) {
      case 'SUM':
        aggregatedValue = values.reduce((sum, v) => sum + v, 0);
        break;
      case 'AVG':
        aggregatedValue = values.reduce((sum, v) => sum + v, 0) / values.length;
        break;
      case 'COUNT':
        aggregatedValue = values.length;
        break;
      case 'MIN':
        aggregatedValue = Math.min(...values);
        break;
      case 'MAX':
        aggregatedValue = Math.max(...values);
        break;
      default:
        aggregatedValue = values.reduce((sum, v) => sum + v, 0);
    }

    result.push({
      [groupKey]: key,
      value: Math.round(aggregatedValue * 100) / 100, // Round to 2 decimal places
    });
  });

  return result;
};

export default applyWidgetConfig;

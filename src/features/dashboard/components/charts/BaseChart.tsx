import { ResponsiveContainer } from 'recharts';
import type { Threshold } from '../../../../types/widget';

export interface BaseChartProps {
  data: Record<string, unknown>[];
  xKey: string;
  yKey: string;
  benchmark?: number;
  thresholds?: Threshold[];
}

export const getBarColor = (value: number, thresholds?: Threshold[]): string => {
  if (!thresholds || thresholds.length === 0) return '#8884d8';
  
  // Sort thresholds by value descending
  const sorted = [...thresholds].sort((a, b) => b.value - a.value);
  
  for (const threshold of sorted) {
    if (value >= threshold.value) {
      return threshold.color;
    }
  }
  
  return '#8884d8';
};

export const ChartContainer = ({ children }: { children: React.ReactNode }) => (
  <ResponsiveContainer width="100%" height="100%">
    {children as React.ReactElement}
  </ResponsiveContainer>
);

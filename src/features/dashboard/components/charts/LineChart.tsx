import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import type { BaseChartProps } from './BaseChart';

export const LineChart = ({ data, xKey, yKey, benchmark }: BaseChartProps) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RechartsLineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e9ecef" />
        <XAxis
          dataKey={xKey}
          tick={{ fontSize: 11 }}
          tickLine={false}
          axisLine={{ stroke: '#e9ecef' }}
        />
        <YAxis
          tick={{ fontSize: 11 }}
          tickLine={false}
          axisLine={{ stroke: '#e9ecef' }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: '#fff',
            border: '1px solid #e9ecef',
            borderRadius: '8px',
            fontSize: '12px',
          }}
        />
        {benchmark && (
          <ReferenceLine
            y={benchmark}
            stroke="#ff7300"
            strokeDasharray="5 5"
            label={{ value: 'Benchmark', fill: '#ff7300', fontSize: 11, position: 'right' }}
          />
        )}
        <Line
          type="monotone"
          dataKey={yKey}
          stroke="#8884d8"
          strokeWidth={2}
          dot={{ r: 4, fill: '#8884d8' }}
          activeDot={{ r: 6 }}
        />
      </RechartsLineChart>
    </ResponsiveContainer>
  );
};

export default LineChart;

import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Cell,
} from 'recharts';
import type { BaseChartProps } from './BaseChart';
import { getBarColor } from './BaseChart';

export const BarChart = ({ data, xKey, yKey, benchmark, thresholds }: BaseChartProps) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RechartsBarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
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
        <Bar dataKey={yKey} radius={[4, 4, 0, 0]}>
          {data.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={getBarColor(Number(entry[yKey]), thresholds)}
            />
          ))}
        </Bar>
      </RechartsBarChart>
    </ResponsiveContainer>
  );
};

export default BarChart;

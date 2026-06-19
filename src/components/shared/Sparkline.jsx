import { LineChart, Line } from 'recharts';

export default function Sparkline({ data = [], color = '#6366f1', width = 100, height = 36 }) {
  const chartData = data.map((value, index) => ({ index, value }));

  return (
    <LineChart width={width} height={height} data={chartData}>
      <Line
        type="monotone"
        dataKey="value"
        stroke={color}
        strokeWidth={1.5}
        dot={false}
        activeDot={false}
        isAnimationActive={true}
        animationDuration={800}
      />
    </LineChart>
  );
}

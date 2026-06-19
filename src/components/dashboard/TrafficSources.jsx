import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { motion } from 'framer-motion';
import { trafficSources } from '../../data/mockData';
import './TrafficSources.css';

const RADIAN = Math.PI / 180;
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <p className="tooltip-label">{payload[0].name}</p>
        <p className="tooltip-value" style={{ color: payload[0].payload.color }}>
          {payload[0].value}% of traffic
        </p>
      </div>
    );
  }
  return null;
};

export default function TrafficSources() {
  return (
    <motion.div
      className="traffic-sources"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    >
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Traffic Sources</h3>
          <p className="chart-subtitle">Where your visitors come from</p>
        </div>
      </div>
      <div className="pie-chart-container">
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie
              data={trafficSources}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={105}
              paddingAngle={3}
              dataKey="value"
              label={renderCustomLabel}
              labelLine={false}
              animationDuration={1000}
              animationBegin={200}
            >
              {trafficSources.map((entry, index) => (
                <Cell key={index} fill={entry.color} stroke="transparent" />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="traffic-legend">
        {trafficSources.map((source) => (
          <div key={source.name} className="traffic-legend-item">
            <span className="legend-color" style={{ background: source.color }} />
            <span className="legend-name">{source.name}</span>
            <span className="legend-value">{source.value}%</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

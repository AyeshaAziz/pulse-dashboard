import { motion } from 'framer-motion';
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ResponsiveContainer, Tooltip
} from 'recharts';
import { productPerformanceRadar } from '../../data/mockData';
import './ProductPerformance.css';

const performanceSummary = [
  { label: 'Avg Rating', value: '4.4' },
  { label: 'Retention', value: '87%' },
  { label: 'NPS Score', value: '72' },
  { label: 'Uptime', value: '99.9%' },
  { label: 'CSAT', value: '91%' },
  { label: 'Churn Rate', value: '3.2%' },
];

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { subject } = payload[0].payload;
  return (
    <div style={{
      background: 'var(--bg-secondary)',
      border: '1px solid var(--border-color)',
      borderRadius: 'var(--radius-md)',
      padding: '8px 12px',
      boxShadow: 'var(--shadow-lg)',
    }}>
      <div style={{ fontWeight: 600, fontSize: '0.8125rem', color: 'var(--text-primary)', marginBottom: 2 }}>
        {subject}
      </div>
      {payload.map((entry, i) => (
        <div key={i} style={{ fontSize: '0.75rem', color: entry.color }}>
          {entry.name}: <span style={{ fontWeight: 600 }}>{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function ProductPerformance() {
  return (
    <motion.div
      className="product-performance-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    >
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Performance Overview</h3>
          <p className="chart-subtitle">Product quality and satisfaction metrics</p>
        </div>
      </div>
      <div className="chart-area">
        <ResponsiveContainer width="100%" height={280}>
          <RadarChart data={productPerformanceRadar} outerRadius="70%">
            <PolarGrid stroke="var(--border-color)" />
            <PolarAngleAxis
              dataKey="subject"
              tick={{ fontSize: 10, fill: 'var(--text-secondary)' }}
            />
            <PolarRadiusAxis
              angle={30}
              tick={{ fontSize: 9, fill: 'var(--text-tertiary)' }}
              axisLine={false}
              domain={[0, 100]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Radar
              name="Current"
              dataKey="current"
              stroke="#6366f1"
              fill="#6366f1"
              fillOpacity={0.2}
              strokeWidth={2}
            />
            <Radar
              name="Target"
              dataKey="target"
              stroke="#10b981"
              fill="#10b981"
              fillOpacity={0.1}
              strokeWidth={2}
              strokeDasharray="4 4"
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      <div className="performance-metrics">
        {performanceSummary.map((m, i) => (
          <motion.div
            key={m.label}
            className="perf-metric"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.4 + i * 0.05 }}
          >
            <div className="perf-metric-value">{m.value}</div>
            <div className="perf-metric-label">{m.label}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

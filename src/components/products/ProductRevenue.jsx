import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { productRevenueByCategory } from '../../data/mockData';
import './ProductRevenue.css';

const barColors = ['#6366f1', '#10b981', '#f59e0b', '#3b82f6', '#8b5cf6', '#ef4444', '#ec4899', '#06b6d4'];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--bg-secondary)',
      border: '1px solid var(--border-color)',
      borderRadius: 'var(--radius-md)',
      padding: '10px 14px',
      boxShadow: 'var(--shadow-lg)',
    }}>
      <div style={{ fontWeight: 600, fontSize: '0.8125rem', color: 'var(--text-primary)', marginBottom: 4 }}>
        {label}
      </div>
      {payload.map((entry, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
          <span style={{ width: 8, height: 8, borderRadius: 2, background: entry.color, flexShrink: 0 }} />
          {entry.name}: <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>${(entry.value / 1000).toFixed(0)}K</span>
        </div>
      ))}
    </div>
  );
}

export default function ProductRevenue() {
  return (
    <motion.div
      className="product-revenue-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Revenue by Category</h3>
          <p className="chart-subtitle">Quarterly revenue breakdown across product categories</p>
        </div>
      </div>
      <div className="chart-area">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={productRevenueByCategory} barCategoryGap="20%">
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" vertical={false} />
            <XAxis
              dataKey="quarter"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }}
              tickFormatter={(v) => `$${v / 1000}K`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--bg-card-hover)' }} />
            <Bar dataKey="SaaS" fill={barColors[0]} radius={[4, 4, 0, 0]} />
            <Bar dataKey="Analytics" fill={barColors[1]} radius={[4, 4, 0, 0]} />
            <Bar dataKey="AI" fill={barColors[2]} radius={[4, 4, 0, 0]} />
            <Bar dataKey="Security" fill={barColors[3]} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="product-revenue-legend">
        {['SaaS', 'Analytics', 'AI', 'Security'].map((cat, i) => (
          <div key={cat} className="product-revenue-legend-item">
            <span className="product-revenue-legend-dot" style={{ background: barColors[i] }} />
            {cat}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

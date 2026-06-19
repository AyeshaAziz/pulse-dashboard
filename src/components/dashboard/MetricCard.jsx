import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { useAnimatedCounter } from '../../hooks/useAnimatedCounter';
import Sparkline from '../shared/Sparkline';
import './MetricCard.css';

export default function MetricCard({ title, value, prefix, suffix, change, trend, sparklineData, color, delay = 0 }) {
  const animatedValue = useAnimatedCounter(
    typeof value === 'number' ? value : parseInt(value.replace(/[^0-9]/g, '')),
    1200
  );

  const displayValue = prefix || suffix
    ? `${prefix || ''}${animatedValue.toLocaleString()}${suffix || ''}`
    : value;

  const isUp = trend === 'up';

  return (
    <motion.div
      className="metric-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: delay * 0.1 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <div className="metric-header">
        <span className="metric-title">{title}</span>
        <motion.div
          className={`metric-trend ${isUp ? 'up' : 'down'}`}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 + delay * 0.1 }}
        >
          {isUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          <span>{change}</span>
        </motion.div>
      </div>
      <div className="metric-value">{displayValue}</div>
      <div className="metric-sparkline">
        <Sparkline data={sparklineData} color={color} width={160} height={40} />
      </div>
    </motion.div>
  );
}

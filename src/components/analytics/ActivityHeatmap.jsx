import { motion } from 'framer-motion';
import { weeklyActivity } from '../../data/mockData';
import './ActivityHeatmap.css';

const getColor = (value) => {
  if (value === 0) return 'var(--bg-card)';
  if (value < 6) return 'rgba(99, 102, 241, 0.2)';
  if (value < 12) return 'rgba(99, 102, 241, 0.4)';
  if (value < 18) return 'rgba(99, 102, 241, 0.6)';
  if (value < 24) return 'rgba(99, 102, 241, 0.8)';
  return '#6366f1';
};

const dayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function ActivityHeatmap() {
  return (
    <motion.div
      className="activity-heatmap"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Weekly Activity</h3>
          <p className="chart-subtitle">User activity over the past 20 weeks</p>
        </div>
      </div>
      <div className="heatmap-container">
        <div className="heatmap-labels">
          <div className="heatmap-spacer" />
          {dayLabels.map((day) => (
            <span key={day} className="heatmap-day-label">{day}</span>
          ))}
        </div>
        <div className="heatmap-grid">
          {weeklyActivity[0].map((_, colIndex) => (
            <div key={colIndex} className="heatmap-column">
              {weeklyActivity.map((week, rowIndex) => (
                <motion.div
                  key={rowIndex}
                  className="heatmap-cell"
                  style={{ backgroundColor: getColor(week[colIndex]) }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: (rowIndex * weeklyActivity[0].length + colIndex) * 0.003 }}
                  title={`${week[colIndex]} activities`}
                  whileHover={{ scale: 1.3, zIndex: 10 }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="heatmap-footer">
        <span className="heatmap-label">Less</span>
        <div className="heatmap-scale">
          <div className="scale-cell" style={{ backgroundColor: 'var(--bg-card)' }} />
          <div className="scale-cell" style={{ backgroundColor: 'rgba(99, 102, 241, 0.2)' }} />
          <div className="scale-cell" style={{ backgroundColor: 'rgba(99, 102, 241, 0.4)' }} />
          <div className="scale-cell" style={{ backgroundColor: 'rgba(99, 102, 241, 0.6)' }} />
          <div className="scale-cell" style={{ backgroundColor: 'rgba(99, 102, 241, 0.8)' }} />
          <div className="scale-cell" style={{ backgroundColor: '#6366f1' }} />
        </div>
        <span className="heatmap-label">More</span>
      </div>
    </motion.div>
  );
}

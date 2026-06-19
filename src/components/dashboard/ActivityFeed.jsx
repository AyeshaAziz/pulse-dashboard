import { motion } from 'framer-motion';
import { activityData } from '../../data/mockData';
import './ActivityFeed.css';

const activityIcons = {
  'completed purchase': '🛒',
  'signed up': '🎉',
  'upgraded to Pro': '⭐',
  'cancelled subscription': '❌',
  'submitted ticket': '🎫',
  'updated profile': '✏️',
};

export default function ActivityFeed() {
  return (
    <motion.div
      className="activity-feed"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
    >
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Recent Activity</h3>
          <p className="chart-subtitle">Latest actions from your users</p>
        </div>
        <span className="live-badge">
          <span className="live-dot" />
          Live
        </span>
      </div>
      <div className="activity-list">
        {activityData.map((item, index) => (
          <motion.div
            key={item.id}
            className="activity-item"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            whileHover={{ backgroundColor: 'var(--bg-card-hover)' }}
          >
            <div className="activity-avatar" style={{ background: item.color }}>
              {item.avatar}
            </div>
            <div className="activity-content">
              <p className="activity-text">
                <strong>{item.user}</strong> {item.action}
                {item.amount && <span className="activity-amount"> {item.amount}</span>}
              </p>
              <span className="activity-time">{item.time}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

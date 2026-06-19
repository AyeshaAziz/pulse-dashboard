import { motion } from 'framer-motion';
import MetricCard from '../components/dashboard/MetricCard';
import RevenueChart from '../components/dashboard/RevenueChart';
import TrafficSources from '../components/dashboard/TrafficSources';
import ActivityFeed from '../components/dashboard/ActivityFeed';
import TopProducts from '../components/dashboard/TopProducts';
import { sparklineData } from '../data/mockData';
import './DashboardPage.css';

const metrics = [
  {
    title: 'Total Revenue',
    value: 4580000,
    prefix: '$',
    change: '+12.5%',
    trend: 'up',
    sparkline: sparklineData.revenue,
    color: '#6366f1',
  },
  {
    title: 'Active Users',
    value: 24800,
    change: '+18.2%',
    trend: 'up',
    sparkline: sparklineData.users,
    color: '#10b981',
  },
  {
    title: 'Conversion Rate',
    value: 4.6,
    suffix: '%',
    change: '+2.1%',
    trend: 'up',
    sparkline: sparklineData.conversion,
    color: '#f59e0b',
  },
  {
    title: 'Active Sessions',
    value: 6580,
    change: '-3.4%',
    trend: 'down',
    sparkline: sparklineData.sessions,
    color: '#ef4444',
  },
];

export default function DashboardPage() {
  return (
    <div className="dashboard-page">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-description">Your business overview at a glance</p>
        </div>
        <div className="page-actions">
          <span className="last-updated">Updated just now</span>
          <div className="status-dot" />
        </div>
      </motion.div>

      <div className="metrics-grid">
        {metrics.map((metric, index) => (
          <MetricCard key={metric.title} {...metric} delay={index} />
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-main">
          <RevenueChart />
        </div>
        <div className="dashboard-side">
          <TrafficSources />
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-main">
          <TopProducts />
        </div>
        <div className="dashboard-side">
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
}

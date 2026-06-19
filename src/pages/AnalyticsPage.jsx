import { motion } from 'framer-motion';
import ComparisonChart from '../components/analytics/ComparisonChart';
import ActivityHeatmap from '../components/analytics/ActivityHeatmap';
import ConversionFunnel from '../components/analytics/ConversionFunnel';
import DateRangePicker from '../components/analytics/DateRangePicker';
import './AnalyticsPage.css';

export default function AnalyticsPage() {
  return (
    <div className="analytics-page">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div>
          <h1 className="page-title">Analytics</h1>
          <p className="page-description">Deep dive into your metrics</p>
        </div>
        <DateRangePicker />
      </motion.div>

      <div className="analytics-grid">
        <div className="analytics-full">
          <ComparisonChart />
        </div>
      </div>

      <div className="analytics-grid analytics-two-col">
        <ActivityHeatmap />
        <ConversionFunnel />
      </div>
    </div>
  );
}

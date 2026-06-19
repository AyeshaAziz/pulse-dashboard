import { motion } from 'framer-motion';
import { funnelData } from '../../data/mockData';
import './ConversionFunnel.css';

export default function ConversionFunnel() {
  const maxValue = funnelData[0].value;

  return (
    <motion.div
      className="conversion-funnel"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Conversion Funnel</h3>
          <p className="chart-subtitle">User journey from visitor to paid</p>
        </div>
      </div>
      <div className="funnel-container">
        {funnelData.map((step, index) => {
          const widthPercent = (step.value / maxValue) * 100;
          const prevValue = index > 0 ? funnelData[index - 1].value : step.value;
          const dropoff = index > 0 ? ((prevValue - step.value) / prevValue) * 100 : null;

          return (
            <motion.div
              key={step.name}
              className="funnel-step"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="funnel-bar-wrapper">
                <motion.div
                  className="funnel-bar"
                  initial={{ width: 0 }}
                  animate={{ width: `${widthPercent}%` }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
                >
                  <div className="funnel-bar-fill" />
                </motion.div>
              </div>
              <div className="funnel-info">
                <span className="funnel-name">{step.name}</span>
                <div className="funnel-stats">
                  <span className="funnel-value">{step.value.toLocaleString()}</span>
                  <span className="funnel-percent">{step.percentage}%</span>
                  {dropoff !== null && (
                    <span className="funnel-dropoff">-{dropoff.toFixed(0)}%</span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

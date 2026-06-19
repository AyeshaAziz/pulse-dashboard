import { motion } from 'framer-motion';
import { Package, DollarSign, TrendingUp, ShoppingCart } from 'lucide-react';
import ProductTable from '../components/products/ProductTable';
import ProductRevenue from '../components/products/ProductRevenue';
import ProductPerformance from '../components/products/ProductPerformance';
import './ProductsPage.css';

const summaryCards = [
  {
    label: 'Total Products',
    value: '24',
    change: '+3',
    trend: 'up',
    icon: Package,
    color: '#6366f1',
    bg: 'rgba(99, 102, 241, 0.12)',
  },
  {
    label: 'Total Revenue',
    value: '$1.24M',
    change: '+14.2%',
    trend: 'up',
    icon: DollarSign,
    color: '#10b981',
    bg: 'rgba(16, 185, 129, 0.12)',
  },
  {
    label: 'Avg Growth',
    value: '+8.7%',
    change: '+2.1%',
    trend: 'up',
    icon: TrendingUp,
    color: '#f59e0b',
    bg: 'rgba(245, 158, 11, 0.12)',
  },
  {
    label: 'Units Sold',
    value: '48.2K',
    change: '-1.3%',
    trend: 'down',
    icon: ShoppingCart,
    color: '#ef4444',
    bg: 'rgba(239, 68, 68, 0.12)',
  },
];

export default function ProductsPage() {
  return (
    <div className="products-page">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div>
          <h1 className="page-title">Products</h1>
          <p className="page-description">Manage and track your product catalog performance</p>
        </div>
        <div className="page-actions">
          <span className="last-updated">Last sync 5 min ago</span>
          <div className="status-dot" />
        </div>
      </motion.div>

      <div className="products-summary-grid">
        {summaryCards.map((card, index) => (
          <motion.div
            key={card.label}
            className="products-summary-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
          >
            <div className="summary-icon-wrapper" style={{ background: card.bg, color: card.color }}>
              <card.icon size={20} />
            </div>
            <div className="summary-label">{card.label}</div>
            <div className="summary-value">{card.value}</div>
            <div className={`summary-change ${card.trend}`}>
              {card.trend === 'up' ? <TrendingUp size={12} /> : <TrendingUp size={12} style={{ transform: 'rotate(180deg)' }} />}
              {card.change} vs last month
            </div>
          </motion.div>
        ))}
      </div>

      <div className="products-charts-grid">
        <ProductRevenue />
        <ProductPerformance />
      </div>

      <div className="products-table-section">
        <ProductTable />
      </div>
    </div>
  );
}

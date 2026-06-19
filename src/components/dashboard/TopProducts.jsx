import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, ArrowUpDown } from 'lucide-react';
import { topProducts } from '../../data/mockData';
import Badge from '../shared/Badge';
import './TopProducts.css';

export default function TopProducts() {
  return (
    <motion.div
      className="top-products"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5 }}
    >
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Top Products</h3>
          <p className="chart-subtitle">Best performing products by revenue</p>
        </div>
      </div>
      <div className="products-table-wrapper">
        <table className="products-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>
                <span className="th-content">
                  Revenue
                  <ArrowUpDown size={12} />
                </span>
              </th>
              <th>Growth</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {topProducts.map((product, index) => (
              <motion.tr
                key={product.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ backgroundColor: 'var(--bg-card-hover)' }}
              >
                <td>
                  <span className="product-name">{product.name}</span>
                </td>
                <td>
                  <span className="product-category">{product.category}</span>
                </td>
                <td>
                  <span className="product-revenue">{product.revenue}</span>
                </td>
                <td>
                  <span className={`product-growth ${product.trend}`}>
                    {product.trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    {product.growth}
                  </span>
                </td>
                <td>
                  <Badge>{product.status}</Badge>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

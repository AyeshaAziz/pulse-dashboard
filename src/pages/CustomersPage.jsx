import { motion } from 'framer-motion';
import CustomerTable from '../components/customers/CustomerTable';
import CustomerSegmentation from '../components/customers/CustomerSegmentation';
import './CustomersPage.css';

export default function CustomersPage() {
  return (
    <div className="customers-page">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div>
          <h1 className="page-title">Customers</h1>
          <p className="page-description">Manage and analyze your customer base</p>
        </div>
      </motion.div>

      <div className="customers-grid">
        <div className="customers-full">
          <CustomerTable />
        </div>
      </div>

      <div className="customers-grid">
        <CustomerSegmentation />
      </div>
    </div>
  );
}

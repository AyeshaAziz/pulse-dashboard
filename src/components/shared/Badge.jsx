import { motion } from 'framer-motion';
import './Badge.css';

const variants = {
  Active: 'success',
  Growing: 'warning',
  Declining: 'danger',
  Inactive: 'default',
  Free: 'default',
  Pro: 'primary',
  Enterprise: 'primary',
};

export default function Badge({ children, variant }) {
  const resolved = variants[children] || variant || 'default';

  return (
    <motion.span
      className={`badge badge-${resolved}`}
      initial={{ scale: 0.9 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.2 }}
    >
      {resolved === 'success' && <span className="badge-dot" />}
      {children}
    </motion.span>
  );
}

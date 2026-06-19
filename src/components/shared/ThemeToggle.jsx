import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import './ThemeToggle.css';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      <motion.div
        className="toggle-track"
        animate={{ background: theme === 'dark' ? '#1a1f2e' : '#e2e8f0' }}
      >
        <motion.div
          className="toggle-thumb"
          animate={{ x: theme === 'dark' ? 22 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        >
          {theme === 'dark' ? <Moon size={12} /> : <Sun size={12} />}
        </motion.div>
      </motion.div>
    </button>
  );
}

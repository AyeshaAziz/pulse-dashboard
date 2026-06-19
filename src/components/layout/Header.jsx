import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Sun, Moon, Menu } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import GlobalSearch from './GlobalSearch';
import './Header.css';

export default function Header({ onMenuToggle }) {
  const { theme, toggleTheme } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, text: 'Revenue target exceeded by 12%', time: '2 min ago', unread: true },
    { id: 2, text: 'New user milestone: 25k active users', time: '1 hour ago', unread: true },
    { id: 3, text: 'Server maintenance scheduled', time: '3 hours ago', unread: false },
  ];

  return (
    <header className="header">
      <div className="header-left">
        <button className="mobile-menu-btn" onClick={onMenuToggle}>
          <Menu size={20} />
        </button>
        <GlobalSearch />
      </div>

      <div className="header-right">
        <button className="icon-btn theme-btn" onClick={toggleTheme} title="Toggle theme">
          <motion.div
            key={theme}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </motion.div>
        </button>

        <div className="notification-container">
          <button
            className="icon-btn notification-btn"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell size={18} />
            <span className="notification-dot" />
          </button>
          <AnimatePresence>
            {showNotifications && (
              <motion.div
                className="notification-dropdown"
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.15 }}
              >
                <div className="dropdown-header">
                  <span className="dropdown-title">Notifications</span>
                  <span className="dropdown-count">3</span>
                </div>
                {notifications.map(n => (
                  <div key={n.id} className={`notification-item ${n.unread ? 'unread' : ''}`}>
                    <div className="notification-content">
                      <p className="notification-text">{n.text}</p>
                      <span className="notification-time">{n.time}</span>
                    </div>
                    {n.unread && <div className="unread-dot" />}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="header-divider" />

        <div className="header-profile">
          <div className="header-avatar">AR</div>
        </div>
      </div>
    </header>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Bell, Shield, Save } from 'lucide-react';
import ThemeToggle from '../shared/ThemeToggle';
import './SettingsForm.css';

export default function SettingsForm() {
  const [profile, setProfile] = useState({
    name: 'Alex Rivera',
    email: 'alex@pulse.io',
    company: 'Pulse Analytics Inc.',
  });
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    pushNotifications: true,
    weeklyReport: false,
    productUpdates: true,
  });
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <motion.div
      className="settings-form"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <form onSubmit={handleSave}>
        <div className="settings-section">
          <div className="settings-section-header">
            <User size={18} />
            <h3>Profile Settings</h3>
          </div>
          <div className="settings-fields">
            <div className="field-group">
              <label className="field-label">Full Name</label>
              <input
                type="text"
                className="field-input"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              />
            </div>
            <div className="field-group">
              <label className="field-label">Email</label>
              <input
                type="email"
                className="field-input"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              />
            </div>
            <div className="field-group">
              <label className="field-label">Company</label>
              <input
                type="text"
                className="field-input"
                value={profile.company}
                onChange={(e) => setProfile({ ...profile, company: e.target.value })}
              />
            </div>
          </div>
        </div>

        <div className="settings-section">
          <div className="settings-section-header">
            <Bell size={18} />
            <h3>Notifications</h3>
          </div>
          <div className="settings-toggles">
            {Object.entries(notifications).map(([key, value]) => (
              <div key={key} className="toggle-row">
                <span className="toggle-label">
                  {key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())}
                </span>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={() => setNotifications({ ...notifications, [key]: !value })}
                  />
                  <span className="switch-slider" />
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="settings-section">
          <div className="settings-section-header">
            <Shield size={18} />
            <h3>Appearance</h3>
          </div>
          <div className="settings-theme-row">
            <span className="toggle-label">Dark Mode</span>
            <ThemeToggle />
          </div>
        </div>

        <motion.button
          type="submit"
          className="save-btn"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Save size={16} />
          {saved ? 'Saved!' : 'Save Changes'}
        </motion.button>
      </form>
    </motion.div>
  );
}

import { motion } from 'framer-motion';
import SettingsForm from '../components/settings/SettingsForm';
import './SettingsPage.css';

export default function SettingsPage() {
  return (
    <div className="settings-page">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-description">Manage your account preferences</p>
        </div>
      </motion.div>

      <SettingsForm />
    </div>
  );
}

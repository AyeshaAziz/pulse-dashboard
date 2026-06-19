import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ChevronDown } from 'lucide-react';
import './DateRangePicker.css';

const presets = [
  { label: '7 days', value: '7d' },
  { label: '30 days', value: '30d' },
  { label: '90 days', value: '90d' },
  { label: '1 year', value: '1y' },
];

export default function DateRangePicker() {
  const [activePreset, setActivePreset] = useState('30d');

  return (
    <div className="date-range-picker">
      <div className="date-range-presets">
        {presets.map((preset) => (
          <button
            key={preset.value}
            className={`preset-btn ${activePreset === preset.value ? 'active' : ''}`}
            onClick={() => setActivePreset(preset.value)}
          >
            {preset.label}
          </button>
        ))}
      </div>
      <motion.button
        className="date-range-btn"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Calendar size={14} />
        <span>Jun 19, 2025 - Jun 19, 2026</span>
        <ChevronDown size={14} />
      </motion.button>
    </div>
  );
}

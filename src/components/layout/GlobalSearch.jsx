import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, LayoutDashboard, BarChart3, Users, ShoppingBag, Settings, User, Package, ArrowRight } from 'lucide-react';
import { search } from '../../data/searchData';
import './GlobalSearch.css';

const iconMap = {
  LayoutDashboard: LayoutDashboard,
  BarChart3: BarChart3,
  Users: Users,
  ShoppingBag: ShoppingBag,
  Settings: Settings,
};

export default function GlobalSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const handleSearch = useCallback((value) => {
    setQuery(value);
    if (value.trim().length > 0) {
      const res = search(value);
      setResults(res);
      setIsOpen(true);
      setActiveIndex(-1);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, []);

  const navigateTo = useCallback((item) => {
    setIsOpen(false);
    setQuery('');
    setResults([]);
    navigate(item.path);
  }, [navigate]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
        inputRef.current?.blur();
      }
      if (isOpen) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setActiveIndex(prev => (prev < results.length - 1 ? prev + 1 : 0));
        }
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          setActiveIndex(prev => (prev > 0 ? prev - 1 : results.length - 1));
        }
        if (e.key === 'Enter' && activeIndex >= 0 && results[activeIndex]) {
          e.preventDefault();
          navigateTo(results[activeIndex]);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, results, activeIndex, navigateTo]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target) &&
          inputRef.current && !inputRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const groupedResults = results.reduce((acc, item) => {
    const group = item.type || 'page';
    if (!acc[group]) acc[group] = [];
    acc[group].push(item);
    return acc;
  }, {});

  const groupLabels = {
    undefined: 'Pages',
    customer: 'Customers',
    product: 'Products',
  };

  const typeIcons = {
    customer: User,
    product: Package,
  };

  return (
    <div className="global-search">
      <div className={`search-bar ${isOpen ? 'focused' : ''}`}>
        <Search size={16} className="search-icon" />
        <input
          ref={inputRef}
          type="text"
          placeholder="Search anything..."
          className="search-input"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => { if (results.length > 0) setIsOpen(true); }}
        />
        <kbd className="search-hint">⌘K</kbd>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={dropdownRef}
            className="search-dropdown"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.15 }}
          >
            {results.length === 0 ? (
              <div className="search-empty">
                <Search size={24} />
                <span>No results found for "<strong>{query}</strong>"</span>
              </div>
            ) : (
              Object.entries(groupedResults).map(([group, items]) => (
                <div key={group} className="search-group">
                  <div className="search-group-label">{groupLabels[group] || group}</div>
                  {items.map((item, idx) => {
                    const idxInList = results.indexOf(item);
                    const Icon = typeIcons[item.type] || iconMap[item.icon];
                    return (
                      <div
                        key={`${item.type || 'page'}-${item.label}`}
                        className={`search-result-item ${activeIndex === idxInList ? 'active' : ''}`}
                        onMouseEnter={() => setActiveIndex(idxInList)}
                        onClick={() => navigateTo(item)}
                      >
                        <div className="result-icon-wrapper">
                          {Icon && <Icon size={16} />}
                        </div>
                        <div className="result-text">
                          <span className="result-label">{highlightMatch(item.label, query)}</span>
                          {item.subtitle && <span className="result-subtitle">{item.subtitle}</span>}
                        </div>
                        <ArrowRight size={14} className="result-arrow" />
                      </div>
                    );
                  })}
                </div>
              ))
            )}
            <div className="search-footer">
              <span className="search-footer-hint"><kbd>↑↓</kbd> navigate</span>
              <span className="search-footer-hint"><kbd>↵</kbd> open</span>
              <span className="search-footer-hint"><kbd>esc</kbd> close</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function highlightMatch(text, query) {
  if (!query) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <strong>{text.slice(idx, idx + query.length)}</strong>
      {text.slice(idx + query.length)}
    </>
  );
}

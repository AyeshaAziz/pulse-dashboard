import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, TrendingUp, TrendingDown, ChevronUp, ChevronDown,
  ChevronLeft, ChevronRight, LayoutGrid, List, Package, Star, ShoppingBag
} from 'lucide-react';
import { products } from '../../data/mockData';
import Badge from '../shared/Badge';
import './ProductTable.css';

const ITEMS_PER_PAGE = 8;

const categoryColors = {
  SaaS: { bg: 'rgba(99, 102, 241, 0.12)', color: '#6366f1' },
  Analytics: { bg: 'rgba(59, 130, 246, 0.12)', color: '#3b82f6' },
  AI: { bg: 'rgba(139, 92, 246, 0.12)', color: '#8b5cf6' },
  Productivity: { bg: 'rgba(16, 185, 129, 0.12)', color: '#10b981' },
  Security: { bg: 'rgba(245, 158, 11, 0.12)', color: '#f59e0b' },
  Infrastructure: { bg: 'rgba(239, 68, 68, 0.12)', color: '#ef4444' },
  Marketing: { bg: 'rgba(236, 72, 153, 0.12)', color: '#ec4899' },
  Communication: { bg: 'rgba(6, 182, 212, 0.12)', color: '#06b6d4' },
};

const categories = ['All', ...Object.keys(categoryColors)];

function getStockColor(stock) {
  if (stock > 70) return 'var(--success)';
  if (stock > 30) return 'var(--warning)';
  return 'var(--danger)';
}

function renderStars(rating) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <Star
        key={i}
        size={12}
        fill={i <= Math.round(rating) ? 'currentColor' : 'none'}
        className={i <= Math.round(rating) ? '' : 'star-empty'}
      />
    );
  }
  return stars;
}

export default function ProductTable() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState('All');
  const [viewMode, setViewMode] = useState('table');
  const [sortBy, setSortBy] = useState(null);
  const [sortDir, setSortDir] = useState('asc');

  const filtered = useMemo(() => {
    return products.filter(p => {
      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase()) ||
        p.sku.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === 'All' || p.category === category;
      return matchSearch && matchCategory;
    });
  }, [search, category]);

  const sorted = useMemo(() => {
    if (!sortBy) return filtered;
    return [...filtered].sort((a, b) => {
      let valA = a[sortBy];
      let valB = b[sortBy];
      if (typeof valA === 'string') {
        return sortDir === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
      }
      return sortDir === 'asc' ? valA - valB : valB - valA;
    });
  }, [filtered, sortBy, sortDir]);

  const totalPages = Math.ceil(sorted.length / ITEMS_PER_PAGE);
  const paginated = sorted.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handleSort = (key) => {
    if (sortBy === key) {
      setSortDir(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(key);
      setSortDir('asc');
    }
  };

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    setPage(1);
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  return (
    <motion.div
      className="product-table-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="product-table-top">
        <div className="chart-header">
          <div>
            <h3 className="chart-title">Product Catalog</h3>
            <p className="chart-subtitle">{filtered.length} products found</p>
          </div>
        </div>
        <div className="product-table-controls">
          <div className="product-search">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={handleSearch}
              className="search-input"
              id="product-search-input"
            />
          </div>
          <div className="view-toggle">
            <button
              className={`view-toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
              onClick={() => setViewMode('table')}
              title="Table view"
              id="view-table-btn"
            >
              <List size={16} />
            </button>
            <button
              className={`view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              title="Grid view"
              id="view-grid-btn"
            >
              <LayoutGrid size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="category-filters">
        {categories.map(cat => (
          <button
            key={cat}
            className={`category-chip ${category === cat ? 'active' : ''}`}
            onClick={() => handleCategoryChange(cat)}
            id={`filter-${cat.toLowerCase()}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {paginated.length === 0 ? (
          <motion.div
            className="product-empty"
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="product-empty-icon">
              <Package size={24} />
            </div>
            <h4>No products found</h4>
            <p>Try adjusting your search or filter criteria</p>
          </motion.div>
        ) : viewMode === 'table' ? (
          <motion.div
            key="table"
            className="product-table-wrapper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ marginTop: 16 }}
          >
            <table className="product-table-inner">
              <thead>
                <tr>
                  {[
                    { key: 'name', label: 'Product' },
                    { key: 'price', label: 'Price' },
                    { key: 'unitsSold', label: 'Units Sold' },
                    { key: 'revenue', label: 'Revenue' },
                    { key: 'growth', label: 'Growth' },
                    { key: 'rating', label: 'Rating' },
                    { key: 'stock', label: 'Stock' },
                    { key: 'status', label: 'Status' },
                  ].map(({ key, label }) => (
                    <th key={key} onClick={() => handleSort(key)}>
                      <span className="th-content">
                        {label}
                        {sortBy === key && (
                          sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />
                        )}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginated.map((product, index) => {
                  const catStyle = categoryColors[product.category] || { bg: 'var(--bg-card)', color: 'var(--text-secondary)' };
                  return (
                    <motion.tr
                      key={product.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.03 }}
                    >
                      <td>
                        <div className="product-info-cell">
                          <div
                            className="product-icon-box"
                            style={{ background: catStyle.bg, color: catStyle.color }}
                          >
                            <ShoppingBag size={18} />
                          </div>
                          <div className="product-info-text">
                            <span className="product-info-name">{product.name}</span>
                            <span className="product-info-id">{product.sku}</span>
                          </div>
                        </div>
                      </td>
                      <td><span className="product-price">${product.price.toFixed(2)}</span></td>
                      <td><span className="product-units">{product.unitsSold.toLocaleString()}</span></td>
                      <td><span className="product-rev">${product.revenue.toLocaleString()}</span></td>
                      <td>
                        <span className={`product-growth-cell ${product.growth >= 0 ? 'up' : 'down'}`}>
                          {product.growth >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                          {product.growth >= 0 ? '+' : ''}{product.growth}%
                        </span>
                      </td>
                      <td>
                        <div className="product-rating">
                          {renderStars(product.rating)}
                          <span style={{ marginLeft: 2, color: 'var(--text-secondary)', fontSize: '0.6875rem' }}>{product.rating}</span>
                        </div>
                      </td>
                      <td>
                        <div className="stock-indicator">
                          <div className="stock-bar">
                            <div
                              className="stock-fill"
                              style={{ width: `${product.stock}%`, background: getStockColor(product.stock) }}
                            />
                          </div>
                          <span className="stock-label" style={{ color: getStockColor(product.stock) }}>
                            {product.stock}%
                          </span>
                        </div>
                      </td>
                      <td><Badge>{product.status}</Badge></td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            className="product-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ marginTop: 16 }}
          >
            {paginated.map((product, index) => {
              const catStyle = categoryColors[product.category] || { bg: 'var(--bg-card)', color: 'var(--text-secondary)' };
              return (
                <motion.div
                  key={product.id}
                  className="product-grid-card"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  style={{ '--card-accent': catStyle.color }}
                  whileHover={{ y: -4 }}
                >
                  <style>{`.product-grid-card:nth-child(${index + 1})::before { background: ${catStyle.color}; }`}</style>
                  <div className="product-grid-top">
                    <div className="product-grid-icon" style={{ background: catStyle.bg, color: catStyle.color }}>
                      <ShoppingBag size={20} />
                    </div>
                    <Badge>{product.status}</Badge>
                  </div>
                  <div className="product-grid-name">{product.name}</div>
                  <div className="product-grid-category">{product.category} · {product.sku}</div>
                  <div className="product-grid-stats">
                    <div className="product-grid-stat">
                      <span className="product-grid-stat-label">Price</span>
                      <span className="product-grid-stat-value">${product.price.toFixed(2)}</span>
                    </div>
                    <div className="product-grid-stat">
                      <span className="product-grid-stat-label">Revenue</span>
                      <span className="product-grid-stat-value">${product.revenue.toLocaleString()}</span>
                    </div>
                    <div className="product-grid-stat">
                      <span className="product-grid-stat-label">Growth</span>
                      <span className="product-grid-stat-value" style={{ color: product.growth >= 0 ? 'var(--success)' : 'var(--danger)' }}>
                        {product.growth >= 0 ? '+' : ''}{product.growth}%
                      </span>
                    </div>
                    <div className="product-grid-stat">
                      <span className="product-grid-stat-label">Rating</span>
                      <span className="product-grid-stat-value" style={{ color: 'var(--warning)' }}>
                        ★ {product.rating}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {totalPages > 1 && (
        <div className="pagination">
          <span className="pagination-info">
            Page {page} of {totalPages} · {sorted.length} products
          </span>
          <div className="pagination-btns">
            <button
              className="pagination-btn"
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
              id="products-prev-btn"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              className="pagination-btn"
              disabled={page === totalPages}
              onClick={() => setPage(p => p + 1)}
              id="products-next-btn"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
}

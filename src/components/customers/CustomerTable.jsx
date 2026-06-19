import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown, ChevronUp, ChevronLeft, ChevronRight } from 'lucide-react';
import { customers } from '../../data/mockData';
import Badge from '../shared/Badge';
import './CustomerTable.css';

const ITEMS_PER_PAGE = 8;

export default function CustomerTable() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [expandedId, setExpandedId] = useState(null);
  const [sortBy, setSortBy] = useState(null);
  const [sortDir, setSortDir] = useState('asc');

  const filtered = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    c.company.toLowerCase().includes(search.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) => {
    if (!sortBy) return 0;
    const valA = a[sortBy];
    const valB = b[sortBy];
    if (typeof valA === 'string') {
      return sortDir === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
    }
    return sortDir === 'asc' ? valA - valB : valB - valA;
  });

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

  return (
    <motion.div
      className="customer-table"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="customer-table-header">
        <div className="chart-header">
          <div>
            <h3 className="chart-title">Customers</h3>
            <p className="chart-subtitle">{filtered.length} total customers</p>
          </div>
        </div>
        <div className="customer-search">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search customers..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="search-input"
          />
        </div>
      </div>

      <div className="customer-table-wrapper">
        <table className="customer-table-inner">
          <thead>
            <tr>
              {['name', 'email', 'company', 'plan', 'status', 'revenue', 'joined'].map((key) => (
                <th key={key} onClick={() => handleSort(key)} className="sortable-th">
                  <span className="th-content">
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                    {sortBy === key && (
                      sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginated.map((customer, index) => (
              <motion.tr
                key={customer.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: index * 0.03 }}
                onClick={() => setExpandedId(expandedId === customer.id ? null : customer.id)}
                className="customer-row"
              >
                <td>
                  <div className="customer-name-cell">
                    <div className="customer-avatar-sm">
                      {customer.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="customer-name">{customer.name}</span>
                  </div>
                </td>
                <td className="customer-email">{customer.email}</td>
                <td>{customer.company}</td>
                <td><Badge>{customer.plan}</Badge></td>
                <td><Badge>{customer.status}</Badge></td>
                <td className="customer-revenue">{customer.revenue}</td>
                <td className="customer-joined">{customer.joined}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <span className="pagination-info">
          Page {page} of {totalPages}
        </span>
        <div className="pagination-btns">
          <button
            className="pagination-btn"
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            className="pagination-btn"
            disabled={page === totalPages}
            onClick={() => setPage(p => p + 1)}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

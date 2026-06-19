import { customers, products } from './mockData';

const pages = [
  { path: '/', label: 'Dashboard', keywords: ['home', 'overview', 'metrics', 'kpi', 'revenue', 'analytics'], icon: 'LayoutDashboard' },
  { path: '/analytics', label: 'Analytics', keywords: ['charts', 'graphs', 'data', 'statistics', 'metrics', 'reports'], icon: 'BarChart3' },
  { path: '/customers', label: 'Customers', keywords: ['users', 'clients', 'people', 'accounts', 'leads'], icon: 'Users' },
  { path: '/products', label: 'Products', keywords: ['items', 'catalog', 'inventory', 'services', 'pricing'], icon: 'ShoppingBag' },
  { path: '/settings', label: 'Settings', keywords: ['preferences', 'configuration', 'profile', 'account', 'theme'], icon: 'Settings' },
];

const customerItems = customers.map(c => ({
  type: 'customer',
  path: '/customers',
  label: c.name,
  subtitle: c.email,
  keywords: [c.name, c.email, c.company, c.plan, c.location],
}));

const productItems = products.map(p => ({
  type: 'product',
  path: '/products',
  label: p.name,
  subtitle: `${p.category} — $${p.price}`,
  keywords: [p.name, p.category, p.sku, p.status],
}));

export const searchIndex = [...pages, ...customerItems, ...productItems];

export function search(query) {
  if (!query || query.trim().length < 1) return [];
  const q = query.toLowerCase().trim();
  const results = [];

  for (const item of searchIndex) {
    let score = 0;
    const searchable = [item.label, ...(item.keywords || []), ...(item.subtitle ? [item.subtitle] : [])];

    for (const text of searchable) {
      const t = text.toLowerCase();
      if (t === q) score += 10;
      else if (t.startsWith(q)) score += 5;
      else if (t.includes(q)) score += 2;
    }

    if (score > 0) {
      results.push({ ...item, score });
    }
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, 12);
}

export const revenueData = [
  { month: 'Jan', revenue: 185000, target: 160000, users: 8200 },
  { month: 'Feb', revenue: 220000, target: 190000, users: 9400 },
  { month: 'Mar', revenue: 248000, target: 210000, users: 10500 },
  { month: 'Apr', revenue: 275000, target: 240000, users: 11800 },
  { month: 'May', revenue: 312000, target: 270000, users: 13200 },
  { month: 'Jun', revenue: 298000, target: 300000, users: 12800 },
  { month: 'Jul', revenue: 345000, target: 320000, users: 14500 },
  { month: 'Aug', revenue: 378000, target: 350000, users: 16200 },
  { month: 'Sep', revenue: 420000, target: 380000, users: 17800 },
  { month: 'Oct', revenue: 455000, target: 410000, users: 19500 },
  { month: 'Nov', revenue: 510000, target: 450000, users: 21500 },
  { month: 'Dec', revenue: 585000, target: 500000, users: 24800 },
];

export const trafficSources = [
  { name: 'Organic Search', value: 35, color: '#6366f1' },
  { name: 'Direct', value: 25, color: '#10b981' },
  { name: 'Social Media', value: 20, color: '#f59e0b' },
  { name: 'Referral', value: 12, color: '#3b82f6' },
  { name: 'Email', value: 8, color: '#8b5cf6' },
];

export const activityData = [
  { id: 1, user: 'Sarah Chen', action: 'completed purchase', amount: '$299.00', time: '2 min ago', avatar: 'SC', color: '#6366f1' },
  { id: 2, user: 'Marcus Johnson', action: 'signed up', amount: null, time: '5 min ago', avatar: 'MJ', color: '#10b981' },
  { id: 3, user: 'Emily Rodriguez', action: 'upgraded to Pro', amount: '$49/mo', time: '12 min ago', avatar: 'ER', color: '#8b5cf6' },
  { id: 4, user: 'Alex Kim', action: 'cancelled subscription', amount: null, time: '18 min ago', avatar: 'AK', color: '#ef4444' },
  { id: 5, user: 'Jessica Park', action: 'completed purchase', amount: '$159.00', time: '25 min ago', avatar: 'JP', color: '#f59e0b' },
  { id: 6, user: 'David Thompson', action: 'submitted ticket', amount: null, time: '32 min ago', avatar: 'DT', color: '#3b82f6' },
  { id: 7, user: 'Rachel Green', action: 'completed purchase', amount: '$899.00', time: '41 min ago', avatar: 'RG', color: '#6366f1' },
  { id: 8, user: 'Tom Anderson', action: 'updated profile', amount: null, time: '50 min ago', avatar: 'TA', color: '#10b981' },
];

export const topProducts = [
  { id: 1, name: 'Enterprise Cloud Suite', category: 'SaaS', revenue: '$128,450', growth: '+12.5%', status: 'Active', trend: 'up' },
  { id: 2, name: 'Data Analytics Pro', category: 'Analytics', revenue: '$94,200', growth: '+8.3%', status: 'Active', trend: 'up' },
  { id: 3, name: 'AI Assistant Bot', category: 'AI', revenue: '$67,800', growth: '+24.1%', status: 'Growing', trend: 'up' },
  { id: 4, name: 'Team Collaboration Hub', category: 'Productivity', revenue: '$52,400', growth: '-2.1%', status: 'Declining', trend: 'down' },
  { id: 5, name: 'Security Shield Pro', category: 'Security', revenue: '$41,200', growth: '+5.7%', status: 'Active', trend: 'up' },
  { id: 6, name: 'Cloud Storage Basic', category: 'Infrastructure', revenue: '$33,600', growth: '-0.8%', status: 'Declining', trend: 'down' },
];

export const comparisonData = [
  { month: 'Jan', revenue: 185000, users: 8200, conversion: 2.4 },
  { month: 'Feb', revenue: 220000, users: 9400, conversion: 2.6 },
  { month: 'Mar', revenue: 248000, users: 10500, conversion: 2.8 },
  { month: 'Apr', revenue: 275000, users: 11800, conversion: 3.1 },
  { month: 'May', revenue: 312000, users: 13200, conversion: 3.3 },
  { month: 'Jun', revenue: 298000, users: 12800, conversion: 3.0 },
  { month: 'Jul', revenue: 345000, users: 14500, conversion: 3.5 },
  { month: 'Aug', revenue: 378000, users: 16200, conversion: 3.7 },
  { month: 'Sep', revenue: 420000, users: 17800, conversion: 3.9 },
  { month: 'Oct', revenue: 455000, users: 19500, conversion: 4.1 },
  { month: 'Nov', revenue: 510000, users: 21500, conversion: 4.3 },
  { month: 'Dec', revenue: 585000, users: 24800, conversion: 4.6 },
];

export const weeklyActivity = (() => {
  const weeks = 20;
  const days = 7;
  const data = [];
  for (let w = 0; w < weeks; w++) {
    const week = [];
    for (let d = 0; d < days; d++) {
      week.push(Math.floor(Math.random() * 30));
    }
    data.push(week);
  }
  return data;
})();

export const funnelData = [
  { name: 'Visitors', value: 45800, percentage: 100 },
  { name: 'Sign-ups', value: 12400, percentage: 27 },
  { name: 'Trial Started', value: 7800, percentage: 17 },
  { name: 'Active Users', value: 5200, percentage: 11 },
  { name: 'Paid Users', value: 3100, percentage: 7 },
];

export const customers = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  name: ['Sarah Chen', 'Marcus Johnson', 'Emily Rodriguez', 'Alex Kim', 'Jessica Park',
    'David Thompson', 'Rachel Green', 'Tom Anderson', 'Lisa Wang', 'James Wilson',
    'Olivia Brown', 'Ethan Davis', 'Sophia Miller', 'Liam Garcia', 'Emma Martinez',
    'Noah Robinson', 'Ava Clark', 'Logan Lewis', 'Mia Hall', 'Lucas Young',
    'Charlotte King', 'Mason Wright', 'Amelia Hill', 'Ethan Scott', 'Harper Adams',
    'Alexander Baker', 'Evelyn Nelson', 'Daniel Carter', 'Abigail Mitchell', 'Henry Perez',
    'Elizabeth Roberts', 'Jackson Turner', 'Sofia Phillips', 'Sebastian Campbell', 'Aria Parker',
    'Owen Evans', 'Scarlett Edwards', 'Caleb Collins', 'Grace Stewart', 'Dylan Morris',
    'Chloe Rogers', 'Nathan Reed', 'Lily Cook', 'Gabriel Morgan', 'Ella Bell',
    'Isaac Murphy', 'Avery Bailey', 'Julian Rivera', 'Scarlett Cooper', 'Leo Richardson'][i],
  email: `user${i + 1}@example.com`,
  plan: ['Free', 'Pro', 'Enterprise', 'Pro', 'Free', 'Enterprise', 'Pro', 'Free', 'Pro', 'Free',
    'Enterprise', 'Pro', 'Free', 'Pro', 'Free', 'Enterprise', 'Pro', 'Free', 'Pro', 'Free',
    'Enterprise', 'Pro', 'Free', 'Pro', 'Enterprise', 'Free', 'Pro', 'Enterprise', 'Free', 'Pro',
    'Enterprise', 'Pro', 'Free', 'Pro', 'Free', 'Enterprise', 'Free', 'Pro', 'Enterprise', 'Free',
    'Pro', 'Enterprise', 'Free', 'Pro', 'Enterprise', 'Free', 'Pro', 'Free', 'Enterprise', 'Pro'][i],
  status: ['Active', 'Active', 'Active', 'Inactive', 'Active', 'Active', 'Active', 'Inactive', 'Active', 'Active',
    'Active', 'Active', 'Inactive', 'Active', 'Active', 'Active', 'Active', 'Inactive', 'Active', 'Active',
    'Active', 'Inactive', 'Active', 'Active', 'Active', 'Inactive', 'Active', 'Active', 'Active', 'Inactive',
    'Active', 'Active', 'Active', 'Inactive', 'Active', 'Active', 'Active', 'Inactive', 'Active', 'Active',
    'Active', 'Active', 'Inactive', 'Active', 'Active', 'Active', 'Active', 'Inactive', 'Active', 'Active'][i],
  revenue: `$${(Math.random() * 10000 + 100).toFixed(0)}`,
  joined: `2024-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
  location: ['New York', 'San Francisco', 'Chicago', 'Los Angeles', 'Austin', 'Seattle', 'Miami', 'Denver', 'Boston', 'Portland'][i % 10],
  company: ['Acme Corp', 'TechStart Inc', 'Global Systems', 'Innovate Inc', 'DataFlow', 'CloudNine', 'NextGen', 'PrimeTech', 'Skyline Ltd', 'PeakSoft'][i % 10],
}));

export const customerSegments = [
  { name: 'Enterprise', value: 120, color: '#6366f1' },
  { name: 'SMB', value: 340, color: '#10b981' },
  { name: 'Startup', value: 280, color: '#f59e0b' },
  { name: 'Individual', value: 160, color: '#8b5cf6' },
  { name: 'Agency', value: 100, color: '#3b82f6' },
];

export const sparklineData = {
  revenue: [42000, 45000, 48000, 52000, 49000, 55000, 62000, 68000, 72000, 78000, 85000, 95000],
  users: [1200, 1400, 1600, 1800, 2200, 2500, 2800, 3100, 3500, 3800, 4200, 4800],
  conversion: [2.1, 2.3, 2.5, 2.4, 2.8, 3.0, 3.2, 3.5, 3.7, 3.9, 4.2, 4.5],
  sessions: [3200, 3500, 3800, 4100, 4400, 4700, 5000, 5300, 5600, 5900, 6200, 6500],
};

export const products = [
  { id: 1, name: 'Enterprise Cloud Suite', sku: 'ECS-001', category: 'SaaS', price: 299.00, unitsSold: 4280, revenue: 128450, growth: 12.5, rating: 4.8, stock: 95, status: 'Active' },
  { id: 2, name: 'Data Analytics Pro', sku: 'DAP-002', category: 'Analytics', price: 149.00, unitsSold: 6320, revenue: 94200, growth: 8.3, rating: 4.5, stock: 88, status: 'Active' },
  { id: 3, name: 'AI Assistant Bot', sku: 'AIB-003', category: 'AI', price: 79.00, unitsSold: 8580, revenue: 67800, growth: 24.1, rating: 4.7, stock: 100, status: 'Growing' },
  { id: 4, name: 'Team Collaboration Hub', sku: 'TCH-004', category: 'Productivity', price: 49.00, unitsSold: 10690, revenue: 52400, growth: -2.1, rating: 4.2, stock: 72, status: 'Declining' },
  { id: 5, name: 'Security Shield Pro', sku: 'SSP-005', category: 'Security', price: 199.00, unitsSold: 2070, revenue: 41200, growth: 5.7, rating: 4.6, stock: 60, status: 'Active' },
  { id: 6, name: 'Cloud Storage Basic', sku: 'CSB-006', category: 'Infrastructure', price: 19.99, unitsSold: 16820, revenue: 33600, growth: -0.8, rating: 4.0, stock: 82, status: 'Declining' },
  { id: 7, name: 'Smart Campaign Manager', sku: 'SCM-007', category: 'Marketing', price: 129.00, unitsSold: 3420, revenue: 44100, growth: 15.3, rating: 4.4, stock: 91, status: 'Growing' },
  { id: 8, name: 'Unified Inbox', sku: 'UIN-008', category: 'Communication', price: 39.00, unitsSold: 8950, revenue: 34900, growth: 6.2, rating: 4.3, stock: 78, status: 'Active' },
  { id: 9, name: 'DevOps Pipeline Pro', sku: 'DPP-009', category: 'Infrastructure', price: 249.00, unitsSold: 1580, revenue: 39350, growth: 18.7, rating: 4.9, stock: 100, status: 'Growing' },
  { id: 10, name: 'Customer Insights 360', sku: 'CI3-010', category: 'Analytics', price: 189.00, unitsSold: 2840, revenue: 53680, growth: 11.4, rating: 4.6, stock: 85, status: 'Active' },
  { id: 11, name: 'Workflow Automator', sku: 'WFA-011', category: 'Productivity', price: 69.00, unitsSold: 5120, revenue: 35330, growth: 3.9, rating: 4.1, stock: 68, status: 'Active' },
  { id: 12, name: 'Threat Detection AI', sku: 'TDA-012', category: 'Security', price: 349.00, unitsSold: 920, revenue: 32100, growth: 28.6, rating: 4.8, stock: 100, status: 'Growing' },
  { id: 13, name: 'Social Media Scheduler', sku: 'SMS-013', category: 'Marketing', price: 59.00, unitsSold: 7240, revenue: 42720, growth: -3.5, rating: 3.9, stock: 55, status: 'Declining' },
  { id: 14, name: 'Video Conferencing Plus', sku: 'VCP-014', category: 'Communication', price: 89.00, unitsSold: 4680, revenue: 41650, growth: 7.1, rating: 4.4, stock: 76, status: 'Active' },
  { id: 15, name: 'ML Model Studio', sku: 'MMS-015', category: 'AI', price: 399.00, unitsSold: 780, revenue: 31120, growth: 32.4, rating: 4.9, stock: 100, status: 'Growing' },
  { id: 16, name: 'API Gateway Pro', sku: 'AGP-016', category: 'Infrastructure', price: 159.00, unitsSold: 2140, revenue: 34020, growth: 9.8, rating: 4.5, stock: 90, status: 'Active' },
  { id: 17, name: 'Form Builder Plus', sku: 'FBP-017', category: 'SaaS', price: 29.00, unitsSold: 12400, revenue: 35960, growth: 1.2, rating: 4.0, stock: 44, status: 'Active' },
  { id: 18, name: 'Predictive Analytics', sku: 'PRA-018', category: 'Analytics', price: 279.00, unitsSold: 1320, revenue: 36830, growth: 19.5, rating: 4.7, stock: 97, status: 'Growing' },
  { id: 19, name: 'Identity Manager', sku: 'IDM-019', category: 'Security', price: 119.00, unitsSold: 3080, revenue: 36650, growth: 4.8, rating: 4.3, stock: 65, status: 'Active' },
  { id: 20, name: 'Email Marketing Suite', sku: 'EMS-020', category: 'Marketing', price: 99.00, unitsSold: 4210, revenue: 41680, growth: -1.7, rating: 4.1, stock: 50, status: 'Declining' },
  { id: 21, name: 'Project Board Pro', sku: 'PBP-021', category: 'Productivity', price: 59.00, unitsSold: 6840, revenue: 40360, growth: 10.2, rating: 4.5, stock: 83, status: 'Active' },
  { id: 22, name: 'Chatbot Builder', sku: 'CBB-022', category: 'AI', price: 149.00, unitsSold: 2280, revenue: 33970, growth: 21.8, rating: 4.6, stock: 100, status: 'Growing' },
  { id: 23, name: 'CRM Essentials', sku: 'CRM-023', category: 'SaaS', price: 179.00, unitsSold: 3420, revenue: 61220, growth: 6.9, rating: 4.4, stock: 74, status: 'Active' },
  { id: 24, name: 'Team Chat Pro', sku: 'TCP-024', category: 'Communication', price: 29.00, unitsSold: 14200, revenue: 41180, growth: 13.6, rating: 4.2, stock: 92, status: 'Active' },
];

export const productRevenueByCategory = [
  { quarter: 'Q1 2024', SaaS: 48000, Analytics: 32000, AI: 22000, Security: 18000 },
  { quarter: 'Q2 2024', SaaS: 56000, Analytics: 38000, AI: 31000, Security: 24000 },
  { quarter: 'Q3 2024', SaaS: 64000, Analytics: 45000, AI: 42000, Security: 28000 },
  { quarter: 'Q4 2024', SaaS: 78000, Analytics: 52000, AI: 56000, Security: 35000 },
];

export const productPerformanceRadar = [
  { subject: 'Quality', current: 88, target: 90 },
  { subject: 'Reliability', current: 92, target: 95 },
  { subject: 'Usability', current: 85, target: 88 },
  { subject: 'Performance', current: 90, target: 92 },
  { subject: 'Security', current: 95, target: 96 },
  { subject: 'Support', current: 78, target: 85 },
];

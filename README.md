# Pulse Analytics

A modern, fully-responsive analytics dashboard built with React. Features real-time animated metrics, interactive charts, customer/product management, dark/light theming, and a spotlight-style global search.

## Tech Stack

| Library | Version | Purpose |
|---|---|---|
| React | 19 | UI framework |
| Vite | 8 | Build tool & dev server |
| react-router-dom | 6 | Client-side routing |
| framer-motion | 12 | Animations & transitions |
| recharts | 3 | Charts (area, bar, line, pie, radar) |
| lucide-react | 1 | Icon library |

## Features

- **Dashboard** — Animated metric cards with sparklines, revenue area chart, traffic source donut chart, top products table, and live activity feed.
- **Analytics** — Dual Y-axis comparison chart, custom activity heatmap (20x7 grid), and conversion funnel visualization.
- **Customers** — Sortable/searchable data table with pagination, colored avatars, plan/status badges, and customer segmentation bar chart.
- **Products** — Table/grid view toggle, category filter chips, sortable columns, stock progress bars, star ratings, revenue bar chart, and radar performance chart.
- **Settings** — Profile form, notification toggles, and dark/light theme toggle with persistence.
- **Global Search** — Spotlight-style Cmd+K palette with scored search across pages, customers, and products.
- **Dark/Light Theme** — Full theming via CSS custom properties, toggled with a spring-animated switch.
- **Responsive** — Collapsible sidebar, mobile slide-out navigation, and adaptive grid layouts.

## Architecture

```
<ThemeProvider>
  <BrowserRouter>
    <Layout>
      ├── <Sidebar />          — Navigation, collapse, user section
      ├── <Header />           — GlobalSearch, theme toggle, notifications
      └── <Outlet />           — Page content (framer-motion transitions)
            ├── /              → DashboardPage
            ├── /analytics     → AnalyticsPage
            ├── /customers     → CustomersPage
            ├── /products      → ProductsPage
            └── /settings      → SettingsPage
    </Layout>
  </BrowserRouter>
</ThemeProvider>
```

**Data Flow:** All data is served from `src/data/mockData.js` (50 customers, 24 products, monthly metrics, etc.). A `ThemeContext` provides dark/light state persisted to `localStorage`. The `useAnimatedCounter` hook powers smooth number transitions on metric cards via `requestAnimationFrame`.

## Project Structure

```
src/
├── components/
│   ├── analytics/          ComparisonChart, ActivityHeatmap, ConversionFunnel, DateRangePicker
│   ├── customers/          CustomerTable, CustomerSegmentation
│   ├── dashboard/          MetricCard, RevenueChart, TrafficSources, TopProducts, ActivityFeed
│   ├── layout/             Layout, Sidebar, Header, GlobalSearch
│   ├── products/           ProductTable, ProductRevenue, ProductPerformance
│   ├── settings/           SettingsForm
│   └── shared/             Badge, Sparkline, ThemeToggle
├── context/                ThemeContext
├── data/                   mockData, searchData (full-text search index)
├── hooks/                  useAnimatedCounter
└── pages/                  DashboardPage, AnalyticsPage, CustomersPage, ProductsPage, SettingsPage
```

## Getting Started

```bash
npm install
npm run dev      # Start dev server (Vite)
npm run build    # Production build
npm run preview  # Preview production build
```

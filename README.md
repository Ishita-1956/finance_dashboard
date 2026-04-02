# FinDash — Finance Dashboard UI

A modern, interactive finance dashboard built with **Next.js (App Router)**, **TypeScript**, and **vanilla CSS**. Designed for tracking financial activity with beautiful visualizations, role-based access, and smart insights.

> **Live Demo**: Run locally with `npm run dev` → [http://localhost:3000](http://localhost:3000)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Approach & Design Decisions](#-approach--design-decisions)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Setup Instructions](#-setup-instructions)
- [State Management](#-state-management)
- [Role-Based UI](#-role-based-ui)
- [Pages & Components](#-pages--components)
- [Responsiveness](#-responsiveness)
- [Edge Cases & Attention to Detail](#-edge-cases--attention-to-detail)

---

## 🎯 Overview

FinDash is a frontend-only finance dashboard that lets users:

- **View financial summaries** — Balance, income, and expenses at a glance
- **Explore transactions** — Search, filter, sort, and manage transaction records
- **Understand spending patterns** — Charts and insights that reveal financial habits
- **Switch roles** — Admin (full control, business data) vs Viewer (read-only, personal data)

The focus was on creating an **intuitive, visually polished** interface that demonstrates strong frontend skills — component architecture, state management, responsive design, and thoughtful UX.

---

## 💡 Approach & Design Decisions

### Design Philosophy
- **Premium feel over minimal** — Used glassmorphism cards, gradient accents, floating background animations, and staggered entry animations to create a dashboard that feels modern and alive
- **Dark-first design** — Dark mode is the default, with full light mode support including sidebar theme adaptation
- **Icon consistency** — Used `react-icons` (Heroicons set) throughout for a cohesive visual language instead of inconsistent emojis

### Architecture Decisions
- **App Router (Next.js)** — Chose the latest Next.js App Router for file-based routing and server/client component separation
- **CSS Modules + CSS Variables** — No utility framework dependency; full control over the design system via 40+ CSS custom properties that power both themes
- **React Context + useReducer** — Lightweight but structured state management pattern; no external library overhead while maintaining predictable state updates
- **Role-specific data sets** — Instead of just hiding UI elements, switching roles loads entirely different data (business vs personal), making the demo more realistic

### Assumptions Made
- Mock data spans 6 months (Jan–Jun 2025) with realistic transaction descriptions
- Currency is USD; amounts are formatted with Intl.NumberFormat
- localStorage is used for persistence (theme, role preferences)
- No authentication backend — roles are toggled via sidebar for demonstration

---

## ✨ Features

### Core Requirements

| # | Requirement | Implementation |
|---|-------------|---------------|
| 1 | **Dashboard Overview** | 3 summary cards with trend indicators, balance trend area chart, spending breakdown donut chart |
| 2 | **Transactions Section** | Sortable table with search, category filter, type filter (income/expense), date & amount sorting |
| 3 | **Role-Based UI** | Sidebar toggle: Viewer (read-only, personal data) ↔ Admin (CRUD, business data) |
| 4 | **Insights Section** | 7 insight metrics, monthly income vs expense bar chart, top 5 largest transactions |
| 5 | **State Management** | React Context + useReducer managing transactions, filters, role, and theme |
| 6 | **UI/UX Quality** | Responsive design, dark/light themes, animations, empty state handling |

### Optional Enhancements (All Implemented)

- 🌓 **Dark/Light Mode** — Toggle with smooth CSS transitions; sidebar adapts to both themes
- 💾 **Data Persistence** — Theme and role preferences saved to localStorage
- 🎨 **Animations** — Floating background orbs, staggered card entry, hover lift effects, chart transitions
- 📥 **Export to CSV** — Download filtered transactions as `.csv` file
- 📱 **Fully Responsive** — Collapsible sidebar, adaptive grid layouts, mobile-optimized tables

---

## 🛠️ Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| Framework | Next.js 16 (App Router) | File-based routing, React Server Components support |
| Language | TypeScript | Type safety, better DX, self-documenting code |
| Styling | Vanilla CSS + CSS Modules | Full design control, no framework lock-in, scoped styles |
| Charts | Recharts | Declarative, composable, React-native chart library |
| Icons | react-icons (Heroicons) | Consistent, tree-shakeable icon set |
| State | React Context + useReducer | Lightweight, no external dependency, predictable updates |

---

## 📁 Project Structure

```
finance_dashboard/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx                # Root layout (metadata, HTML shell)
│   ├── ClientLayout.tsx          # Client wrapper (AppProvider, Sidebar, bg animation)
│   ├── globals.css               # Design system (40+ CSS variables, themes, utilities)
│   ├── page.tsx                  # Dashboard page
│   ├── transactions/page.tsx     # Transactions page
│   └── insights/page.tsx         # Insights page
├── components/                   # Reusable UI components
│   ├── Sidebar.tsx               # Navigation, role switcher, theme toggle
│   ├── SummaryCard.tsx           # Metric cards with icons and trends
│   ├── TransactionTable.tsx      # Data table with role-based actions
│   ├── TransactionFilters.tsx    # Search, category, type, sort controls
│   ├── TransactionModal.tsx      # Add/Edit form modal
│   ├── InsightCard.tsx           # Insight metric display
│   ├── ExportButton.tsx          # CSV download
│   └── charts/                   # Chart components
│       ├── BalanceTrendChart.tsx  # Area chart
│       └── SpendingBreakdownChart.tsx  # Donut chart
├── context/
│   └── AppContext.tsx            # Global state (reducer + actions + persistence)
├── data/
│   ├── transactions.ts          # Mock data (admin: 55 business, viewer: 49 personal)
│   └── categories.ts            # Category metadata (colors, icons)
├── types/
│   └── index.ts                 # TypeScript interfaces
└── utils/
    └── helpers.ts               # Formatting, data aggregation, CSV export
```

---

## 🚀 Setup Instructions

### Prerequisites
- **Node.js** ≥ 18
- **npm** ≥ 9

### Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/Ishita-1956/finance_dashboard.git
cd finance_dashboard

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## 🧠 State Management

The app uses **React Context + `useReducer`** — a battle-tested pattern that provides Redux-like predictable state without external dependencies.

```
AppContext
├── State
│   ├── transactions[]     ← Role-specific data (swapped on role change)
│   ├── filters            ← Search, category, type, sort configuration
│   ├── role               ← 'admin' | 'viewer'
│   └── theme              ← 'light' | 'dark'
├── Actions                ← Dispatched via reducer
│   ├── ADD_TRANSACTION
│   ├── EDIT_TRANSACTION
│   ├── DELETE_TRANSACTION
│   ├── SET_FILTERS
│   ├── SET_ROLE           ← Also swaps transaction dataset
│   └── TOGGLE_THEME
└── Persistence            ← localStorage for theme & role
```

**Why this approach?** Context + useReducer gives us:
- Centralized, predictable state updates
- No prop drilling across deeply nested components
- Easy to test and reason about
- Zero bundle size impact from external libraries

---

## 🔐 Role-Based UI

Roles are **more than just hiding buttons** — they change the entire data context:

| Aspect | 👁️ Viewer | ⚙️ Admin |
|--------|----------|---------|
| Data | Personal transactions (groceries, rent, subscriptions) | Business transactions (client payments, server costs, contracts) |
| Transactions | Read-only table | Full CRUD (add, edit, delete buttons visible) |
| Add Transaction | Button hidden | FAB visible with modal form |
| Page Description | "Personal financial summary" | "Business financial overview" |
| Export CSV | ✅ Available | ✅ Available |

Switch roles via the **sidebar toggle** — the entire dashboard updates instantly with new data, metrics, and charts.

---

## 📄 Pages & Components

### Dashboard (`/`)
- **3 Summary Cards** — Balance, Income, Expenses with trend indicators (% change vs last month)
- **Balance Trend Chart** — Area chart showing cumulative balance and income over 6 months
- **Spending Breakdown** — Donut chart with category legend showing percentages
- **Recent Transactions** — Last 5 entries with quick "View All" link

### Transactions (`/transactions`)
- **Search** — Full-text search across descriptions and categories
- **Filters** — Category dropdown (10 categories), type toggle (All/Income/Expense)
- **Sorting** — By date or amount, ascending/descending
- **CRUD** — Add (modal form), Edit (inline modal), Delete (with confirmation) — Admin only
- **Export** — Download filtered results as CSV

### Insights (`/insights`)
- **Key Metrics** — Highest spending category, savings rate, avg daily spending
- **Monthly Trends** — Expense change %, total transaction count
- **Extremes** — Largest expense and income with descriptions
- **Bar Chart** — Monthly income vs expenses comparison
- **Top 5** — Largest transactions table

---

## 📱 Responsiveness

The design follows a **mobile-first approach** with 4 breakpoints:

| Breakpoint | Layout Changes |
|-----------|---------------|
| **Desktop** (>1200px) | Full sidebar, 3-column grids, side-by-side charts |
| **Tablet** (1024px) | 2-column grids, reduced padding |
| **Mobile** (768px) | Collapsible hamburger sidebar, single-column layout |
| **Small Mobile** (480px) | Compact padding, smaller typography |

Key responsive behaviors:
- Sidebar collapses to hamburger menu with overlay on mobile
- Grid layouts adapt from 3→2→1 columns
- Tables scroll horizontally on small screens
- Charts resize proportionally
- Cards reduce padding and font sizes

---

## 🔍 Edge Cases & Attention to Detail

| Scenario | Handling |
|----------|---------|
| **No transactions match filter** | Empty state illustration with helpful message |
| **Zero income** | Savings rate shows 0% instead of NaN |
| **Role switch** | Filters reset, data swaps, UI updates simultaneously |
| **Theme persistence** | Remembered across page refreshes via localStorage |
| **Long transaction descriptions** | Truncated with ellipsis in table cells |
| **Keyboard accessibility** | Modal closes on Escape key |
| **Large numbers** | Formatted with Intl.NumberFormat (currency, commas) |
| **CSV export with no data** | Export button disabled when table is empty |
| **Chart tooltips** | Custom styled tooltips matching the theme |

### UI Polish
- Staggered fade-in animations on page load
- Hover lift effect on all cards
- Glow effects on summary cards (themed per variant)
- Floating background orbs with parallax-like movement
- Smooth theme transitions (no flash of unstyled content)
- Custom scrollbar styling
- Backdrop blur on modal overlays

---

## 📝 Final Notes

This project demonstrates:
- **Clean component architecture** — Each component has a single responsibility with CSS Module scoping
- **TypeScript throughout** — All props, state, and data are fully typed
- **Scalable patterns** — Adding new pages, categories, or chart types requires minimal changes
- **No backend dependency** — Fully frontend, ready to connect to any API in the future

Built as a demonstration of frontend development skills — showing how I approach UI problems, structure code, and deliver polished user experiences.

---

*Built with ❤️ using Next.js, TypeScript, and vanilla CSS*

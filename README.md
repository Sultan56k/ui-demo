# Nova — SaaS Analytics Dashboard

A modern, fully-responsive **multi-page** analytics dashboard built with React, Vite,
Tailwind CSS, Framer Motion and Recharts. Dark glassmorphism UI with animated
charts, page transitions and interactive components.

> Designed & built by **Salman Rajpoot**.

---

## ✨ Features

- **7 routed pages** (React Router) — Dashboard, Analytics, Customers, Orders,
  Payments, Settings, Support — plus a styled **404** page.
- **Animated page transitions** between routes (Framer Motion `AnimatePresence`).
- **Real data visualizations** with Recharts: area, bar, line and donut charts,
  custom glass tooltips, animated sparklines.
- **Interactive UI**: live search & filter (Customers/Orders), tabbed Settings with
  working toggle switches, FAQ accordion, time-range selectors with sliding pills.
- **Fully responsive** — sidebar collapses to a mobile drawer below `lg`.
- **Reusable design system** — shared `Card`, nav config, and design tokens in the
  Tailwind theme (colors, shadows, glow).

## 🛠 Tech Stack

| Area        | Choice                          |
| ----------- | ------------------------------- |
| Framework   | React 19 + Vite                 |
| Styling     | Tailwind CSS (custom dark theme)|
| Routing     | React Router DOM                |
| Animation   | Framer Motion                   |
| Charts      | Recharts                        |
| Icons       | lucide-react                    |

## 🚀 Run locally

```bash
npm install
npm run dev      # http://localhost:5173
```

```bash
npm run build    # production build
npm run preview  # preview the build
```

## 📁 Structure

```
src/
├── components/        # Sidebar, Topbar, Layout, chart widgets
│   └── ui/Card.jsx    # reusable card primitive
├── pages/             # one file per route
├── data/              # mock data + nav config (decoupled from UI)
└── App.jsx            # router setup
```

## 🎤 Interview talking points

- **Why decouple data into `/data`?** UI is independent of the data layer — swapping
  mock data for a real API / React Query is trivial.
- **Why a shared `navConfig`?** Single source of truth for sidebar links *and* route
  header copy — no duplication, easy to extend.
- **Why a `Card` primitive + design tokens?** Consistency and maintainability — the
  whole app shares one visual language.
- **Accessibility/UX**: keyboard-friendly inputs, responsive breakpoints, reduced
  visual noise via hover-revealed actions.

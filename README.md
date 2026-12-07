# Tempo · Time Tracker

A responsive time-tracking app built with **React**, **Chakra UI** and **Redux Toolkit**. It works on phone, tablet and desktop, and keeps your data in the browser.

## Features

- **Timer**: type what you're working on, pick a project, mark it billable and press Start. The running time also shows in the browser tab.
- **Time entries**: grouped by day with daily totals. Edit, delete, or press ▶ to continue an earlier task.
- **Manual entries**: add time you forgot to track, with date, start and end.
- **Projects**: clients, colours, billable flag and hourly rate, with total tracked time per project.
- **Dashboard**: weekly totals, billable share, earnings from project rates, hours per day (stacked by project) and a per-project breakdown. Switch between this week and last week.
- **Dark mode**, a mobile drawer menu, and keyboard-friendly controls.
- Data is saved to `localStorage`. The first visit loads demo data; "Reset demo data" brings it back.

## Tech

| Area | Choice |
| --- | --- |
| UI | React 18, Chakra UI 2 |
| State | Redux Toolkit (slices for timer, entries, projects, UI) + thunks |
| Build | Vite 5 |

```
src/
  store/        Redux slices, demo seed data, localStorage persistence
  components/   Layout, TimerBar, TrackerView, DashboardView, ProjectsView, modals
  utils/time.js formatting and date helpers
```

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

The build uses relative asset paths, so `dist/` can be deployed to any static host (Netlify, Vercel, GitHub Pages).

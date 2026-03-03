<p align="center">
  <img src="https://img.shields.io/badge/version-2.0-6366F1?style=for-the-badge" alt="Version"/>
  <img src="https://img.shields.io/badge/license-MIT-10B981?style=for-the-badge" alt="License"/>
  <img src="https://img.shields.io/badge/build-passing-10B981?style=for-the-badge" alt="Build"/>
  <img src="https://img.shields.io/badge/PRs-welcome-8B5CF6?style=for-the-badge" alt="PRs Welcome"/>
</p>

<h1 align="center">KALNAHIBRO</h1>

<p align="center">
  <strong>Aaj kamainga toh kal khainga.</strong><br/>
  A premium SaaS-style productivity dashboard for people who don't wait for Monday.
</p>

---

## 🧠 About

**KALNAHIBRO** is a full-featured productivity dashboard designed to feel like a $12/month YC-backed startup product — but built with raw internal discipline energy.

It combines habit tracking, task management, and performance analytics into a single, beautifully crafted interface that's calm on the outside and ruthless on the inside.

**Problem it solves:** Generic productivity tools are either too basic to take seriously or too bloated to use daily. KALNAHIBRO delivers a focused, premium experience for serious builders — with zero friction and zero clutter.

---

## 📑 Table of Contents

- [🧠 About](#-about)
- [📑 Table of Contents](#-table-of-contents)
- [✨ Features](#-features)
  - [Dashboard](#dashboard)
  - [Habit Tracker](#habit-tracker)
  - [Task Manager](#task-manager)
  - [Analytics](#analytics)
  - [Personalization](#personalization)
  - [Quality](#quality)
- [📸 Demo / Screenshots](#-demo--screenshots)
- [🛠 Tech Stack](#-tech-stack)
- [📁 Project Structure](#-project-structure)
- [🚀 Installation \& Setup](#-installation--setup)
  - [Prerequisites](#prerequisites)
  - [Quick Start](#quick-start)
  - [Alternative (no Node.js)](#alternative-no-nodejs)
  - [Environment Variables](#environment-variables)
- [💻 Usage](#-usage)
  - [First Launch](#first-launch)
  - [Daily Workflow](#daily-workflow)
  - [Keyboard Shortcuts](#keyboard-shortcuts)
  - [Data Management](#data-management)
- [🧪 Testing](#-testing)
- [🌐 Deployment](#-deployment)
  - [Static Hosting (Recommended)](#static-hosting-recommended)
- [🤝 Contributing](#-contributing)
  - [Guidelines](#guidelines)
- [🗺 Roadmap](#-roadmap)
- [📄 License](#-license)
- [👤 Author](#-author)

---

## ✨ Features

### Dashboard
- Time-based personalized greeting ("Good evening, {name}.")
- Rotating motivational quotes in Hindi-English
- 4 live stat cards with sparklines and trend indicators
- Dynamic performance insight engine
- Daily goal progress tracking
- Easter egg: *"MEOWW, GHOP GHOP GHOP"*

### Habit Tracker
- Habit cards with colored status dots, streak badges, and animated completion toggles
- Progress bars with gradient fills
- GitHub-style consistency heatmap with monthly navigation
- 🎊 Confetti celebration on every 7-day streak milestone

### Task Manager
- Kanban board with **Aaj** / **Progress Mein** / **Done** columns
- Drag-and-drop between columns
- Priority badges (Low / Medium / High) and due dates
- List view toggle

### Analytics
- Weekly output bar chart
- Productivity trend line chart
- 90-day habit consistency heatmap
- Real-time performance insights based on actual user data

### Personalization
- First-visit onboarding (name, focus area, daily goal)
- Custom reset modal with dramatic confirmation UX
- Sound feedback toggle (Web Audio API)
- Full dark mode support with smooth transitions

### Quality
- Fully responsive (mobile sidebar, stacked cards, vertical kanban)
- LocalStorage persistence across sessions
- Smooth micro-animations and page transitions
- Zero external dependencies beyond Chart.js and Inter font

---

## 📸 Demo / Screenshots

> **Live Demo:** Run locally — see [Installation](#-installation--setup)

<details>
<summary>Click to expand screenshots</summary>

| View              | Description                                            |
| ----------------- | ------------------------------------------------------ |
| Dashboard (Light) | Personalized greeting, stat cards, insight banner      |
| Dashboard (Dark)  | Full dark mode with glassmorphism                      |
| Onboarding        | First-visit modal with name, focus, daily goal         |
| Habits            | Habit cards, streaks, GitHub-style heatmap             |
| Tasks             | Kanban board with drag-and-drop                        |
| Analytics         | Charts, heatmap, dynamic insights                      |
| Reset Modal       | Dramatic confirmation with "Yes. Fresh start. No kal." |

</details>

---

## 🛠 Tech Stack

| Layer          | Technology                                                       |
| -------------- | ---------------------------------------------------------------- |
| **Structure**  | HTML5 (Semantic)                                                 |
| **Styling**    | Vanilla CSS (Custom Properties, Glassmorphism, CSS Grid/Flexbox) |
| **Logic**      | Vanilla JavaScript (ES6+, SPA Router, State Management)          |
| **Charts**     | [Chart.js 4.4](https://www.chartjs.org/) (CDN)                   |
| **Typography** | [Inter](https://fonts.google.com/specimen/Inter) (Google Fonts)  |
| **Audio**      | Web Audio API                                                    |
| **Storage**    | localStorage                                                     |
| **Dev Server** | [serve](https://github.com/vercel/serve) (for local development) |

No build tools. No frameworks. No bundlers. Pure web.

---

## 📁 Project Structure

```
KAL-NAHI-BRO/
├── index.html          # Main SPA entry point (sidebar, all pages, modals)
├── css/
│   └── style.css       # Complete design system (~1800 lines)
│                        #   ├── CSS variables (light + dark themes)
│                        #   ├── Layout (sidebar, topbar, pages)
│                        #   ├── Components (cards, forms, toggles)
│                        #   ├── Animations (confetti, skeleton, transitions)
│                        #   └── Responsive breakpoints
├── js/
│   └── app.js          # Application core (~800 lines)
│                        #   ├── State management (localStorage)
│                        #   ├── SPA hash router
│                        #   ├── Onboarding & reset flows
│                        #   ├── Dashboard, Habits, Tasks, Analytics renderers
│                        #   ├── Chart.js integration
│                        #   ├── Dynamic insight engine
│                        #   ├── Confetti & Web Audio
│                        #   └── Event delegation
└── README.md
```

---

## 🚀 Installation & Setup

### Prerequisites

- A modern web browser (Chrome, Firefox, Edge, Safari)
- [Node.js](https://nodejs.org/) (only for the dev server — not a runtime dependency)

### Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/your-username/KAL-NAHI-BRO.git
cd KAL-NAHI-BRO

# 2. Start a local dev server
npx serve@latest -l 3000

# 3. Open in browser
# → http://localhost:3000
```

### Alternative (no Node.js)

Simply open `index.html` directly in your browser. The app works standalone — the only external requests are for Google Fonts and Chart.js CDN.

### Environment Variables

None required. All data is stored in the browser's `localStorage`:

| Key            | Purpose                            |
| -------------- | ---------------------------------- |
| `knb_state`    | Habits, tasks, daily completions   |
| `knb_user`     | Name, focus, daily goal, join date |
| `knb_settings` | Sound toggle preference            |
| `knb_theme`    | Light/dark mode preference         |

---

## 💻 Usage

### First Launch

On first visit, the **onboarding modal** will appear. Enter your:
- **Name** (required)
- **Primary focus** — Startup, Study, Fitness, or Custom
- **Daily goal** (optional) — target number of tasks & habits per day

### Daily Workflow

```
1. Open Dashboard → see greeting, insights, and stats
2. Navigate to Habits → mark today's habits complete
3. Navigate to Tasks → drag tasks through Aaj → Progress Mein → Done
4. Check Analytics → review weekly charts and consistency heatmap
```

### Keyboard Shortcuts

The app uses hash-based routing. Navigate directly via URL:
- `#dashboard` — Dashboard
- `#habits` — Habit tracker
- `#tasks` — Task manager
- `#analytics` — Analytics
- `#settings` — Settings

### Data Management

- **Export:** Settings → Export → downloads `kalnahibro-data.json`
- **Reset:** Settings → Reset → custom confirmation → full wipe + reload

---

## 🧪 Testing

This is a frontend-only application with no test framework currently configured. Manual testing covers:

| Test                               | Status |
| ---------------------------------- | ------ |
| All 5 pages render correctly       | ✅      |
| Dark mode toggle works             | ✅      |
| Onboarding flow completes          | ✅      |
| Habit completion + streak tracking | ✅      |
| Kanban drag-and-drop               | ✅      |
| Custom reset modal + data wipe     | ✅      |
| Chart.js renders in analytics      | ✅      |
| Confetti on 7-day streak           | ✅      |
| Mobile responsive layout           | ✅      |
| Data persists across refresh       | ✅      |

To run your own manual tests:

```bash
npx serve@latest -l 3000
# Open http://localhost:3000 and verify each flow
```

---

## 🌐 Deployment

### Static Hosting (Recommended)

KALNAHIBRO is a static site — deploy to any static host:

**Vercel:**
```bash
npx vercel --prod
```

**Netlify:**
```bash
npx netlify deploy --prod --dir .
```

**GitHub Pages:**
1. Push to a GitHub repository
2. Go to Settings → Pages → Deploy from branch `main`
3. Set root as `/`

**Any web server:**
Just serve the project root. No build step required.

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. **Fork** the repository
2. **Create a feature branch:**
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make your changes** — follow the existing code style
4. **Test** your changes locally
5. **Commit** with a clear message:
   ```bash
   git commit -m "feat: add weekly goal setting"
   ```
6. **Push** and open a **Pull Request**

### Guidelines

- Maintain the premium SaaS aesthetic — no clutter, no basic UI
- Use CSS custom properties for all colors and spacing
- Keep JavaScript vanilla — no framework dependencies
- Follow semantic HTML practices
- Test in both light and dark themes
- Ensure mobile responsiveness

---

## 🗺 Roadmap

- [ ] Backend API with user authentication
- [ ] Cloud sync across devices
- [ ] Habit categories and tagging
- [ ] Weekly/monthly email reports
- [ ] Pomodoro timer integration
- [ ] PWA support (offline mode)
- [ ] Data import from other productivity tools
- [ ] Collaborative team dashboards
- [ ] AI-powered productivity insights
- [ ] Notification system (push + in-app)

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2026 KALNAHIBRO

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

## 👤 Author

**Amaan Ali**

- GitHub: [@AMAANALI70](https://github.com/AMAANALI70)

---

<p align="center">
  <strong>No kal. Only aaj.</strong><br/>
  Built for the ones who don't wait for Monday.
</p>

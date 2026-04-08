# 📅 Wall Calendar — Interactive React Calendar Component

> A polished, interactive wall calendar built with **React + Vite**, featuring a premium wall-calendar aesthetic, date range selection, notes system, and smooth animations.

---

## ✨ Features

### 🎨 UI & Experience
- **Wall Calendar Aesthetic** — Physical wall calendar feel with spiral binding and hero imagery
- **Dark Editorial Theme** — Elegant dark mode with soft glow accents
- **Monthly Hero Images** — Each month features a unique landscape photograph
- **Smooth Page Flip Animation** — Realistic 3D perspective transition between months
- **Responsive Design** — Desktop + Mobile optimized layout

### 📅 Calendar Functionality
- **Day Range Selection** — Select start and end dates with live hover preview
- **Range Highlighting** — Visual feedback for all days within selected range
- **Jump to Today** — Quickly return to current date
- **Month Quick Navigation** — Sidebar month selector for instant jumping
- **Year Picker** — Paginated year picker centred on current view year (serial order)

### 📝 Notes System
- **Single Date Notes** — Add notes to any specific day
- **Persistent Storage** — Notes saved in `localStorage` (no backend needed)
- **Notes Sidebar** — View all notes for the selected month, sorted by date
- **Edit & Delete Notes** — Fully manageable note system
- **Note Indicators** — Gold dot markers on dates that have a note

### 🎉 Holiday Support
- **Predefined Holidays** — Major Indian + international holidays
- **Holiday Indicators** — Red dot markers on holiday dates
- **Holiday List Sidebar** — Month-wise holiday display with date numerals

### ⚡ Performance & UX
- **Optimized Rendering** — `useMemo` for calendar grid calculation
- **Smooth Animations** — CSS transitions and 3D perspective flip effects
- **Lightweight** — Zero external UI libraries
- **Touch Friendly** — Mobile-optimized interactions

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
git clone https://github.com/<your-username>/wall-calendar.git
cd wall-calendar
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🏗️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework (useState, useMemo, useEffect) |
| Vite 5 | Dev server + production build |
| CSS Modules | Scoped component styles |
| Playfair Display | Serif display font (headings) |
| DM Sans | Body text font |
| DM Mono | Monospace font (dates, labels) |
| Unsplash | Free hero images (12 months) |
| localStorage | Note persistence (no backend) |

---

## 📐 Project Structure

```
wall-calendar/
│
├── index.html
├── vite.config.js
├── package.json
│
└── src/
    ├── App.jsx              # Root component
    ├── main.jsx             # React DOM entry point
    ├── index.css            # Global CSS variables & base styles
    │
    └── components/
        ├── Calendar.jsx         # Main calendar component (state + logic)
        └── Calendar.module.css  # Scoped CSS for Calendar
```

---

## 🎨 Design Philosophy

### Premium Editorial Feel
- **Playfair Display** serif for headings — feels like luxury print
- Minimalist dark UI with deep `#0c0e14` background
- Subtle radial glow blobs that shift color per month

### Real-World Calendar Experience
- Animated spiral binding at the top of the card
- 3D page-flip animation on month navigation
- Month-specific landscape photography as hero imagery

### Clean & Minimal UX
- No external component libraries — everything hand-crafted
- Focus on usability: clear visual hierarchy, readable typography
- Smooth hover interactions and micro-animations throughout

---

## 🌟 How to Use

### Selecting a Date Range
1. Click any date to set the **start date**
2. Hover over other dates to preview the range
3. Click another date to set the **end date**
4. Click **✕ Clear** in the banner to reset

### Adding Notes
1. Click any single date — the Notes editor opens in the sidebar
2. Type your note and click **Save**
3. Notes appear with a 🟡 gold dot on the calendar
4. Click a note card in the sidebar to edit or delete it

### Navigating Years
1. Click the **year badge** (e.g. `2026 ▼`) below the month name
2. Use **◀ ▶** to page through years in blocks of 12 (always serial)
3. Click any year to jump to it

---

## 📱 Responsive Layout

| Device | Layout |
|---|---|
| Desktop (> 780px) | Calendar grid + sidebar side by side |
| Tablet | Adaptive, slightly compressed |
| Mobile (≤ 780px) | Fully stacked vertical layout |

---

## 🔮 Future Improvements

- [ ] Drag-to-select range
- [ ] Google Calendar sync
- [ ] Event color labels
- [ ] Multiple notes per day
- [ ] Recurring events
- [ ] Export / Import notes (JSON)
- [ ] Light theme toggle
- [ ] Custom holiday management

---

## 🧠 What This Demonstrates

- React Hooks mastery (`useState`, `useMemo`, `useEffect`)
- Complex state management without any external state library
- UI/UX design from scratch with CSS Modules
- Responsive layout with CSS Grid
- Component architecture and clean code structure
- Animation handling with pure CSS (3D perspective flip)
- `localStorage` persistence pattern

---

## 📄 License

MIT License — free to use, modify, and distribute.

---

## 🙌 Author

**Parv Agarwal**

> Built with ❤️ using React + Vite
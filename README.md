# 📅 Wall Calendar — Interactive React Component

A polished, interactive wall calendar component built with React + Vite.

## ✨ Features

- **Wall Calendar Aesthetic** — Physical wall calendar feel with spiral binding, hero imagery per month, and elegant dark theme
- **Day Range Selector** — Click a start date, then an end date; range highlights with hover preview
- **Notes System** — Click any date to add a note; notes persist via `localStorage`; all month notes listed in the side panel
- **Month Navigation** — Animated page-flip effect when switching months; click the title to pick a year
- **Holiday Markers** — Key Indian + international holidays highlighted with dots and a list below the grid
- **Fully Responsive** — Desktop: side-by-side layout. Mobile: stacked vertically, fully touch-friendly
- **12 Hero Images** — Each month has a unique landscape photograph

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## 🏗️ Tech Stack

- React 18 (hooks: useState, useMemo, useEffect)
- CSS Modules for scoped styling
- Vite for fast dev/build
- Google Fonts: Playfair Display + DM Sans + DM Mono
- Unsplash (free) for hero images
- `localStorage` for note persistence (no backend required)

## 📐 Architecture

```
src/
  App.jsx                  # Root
  index.css                # Global variables & base
  components/
    Calendar.jsx           # Main component (all state + logic)
    Calendar.module.css    # Scoped styles
```

## 🎨 Design Choices

- **Dark editorial theme** with gold accents — luxurious, memorable
- **Playfair Display** serif for headings — feels like a premium print calendar
- **DM Mono** for dates/labels — technical precision
- **CSS perspective flip animation** on month change — tactile feel
- **Radial gradient glows** in background for depth
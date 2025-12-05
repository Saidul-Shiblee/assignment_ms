# ⚽ Interactive Match Timeline

A dynamic, horizontal event timeline for live football matches built with **Next.js 15** and **Framer Motion**. This project demonstrates advanced React patterns, smooth animations, and responsive design.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-FF0055?style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=flat-square&logo=tailwind-css)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)

---

## 🎯 Project Overview

This project was developed as a technical assessment to create an interactive match timeline component that displays real-time football match events with smooth animations and intuitive user interactions.

### Task Requirements

| Requirement | Status |
|-------------|--------|
| JSON event list input | ✅ Implemented |
| Scrollable horizontal timeline | ✅ Implemented |
| Event icons (goal, foul, card, VAR) | ✅ Implemented |
| Hover → Tooltip | ✅ Implemented |
| Click → Modal with details | ✅ Implemented |
| Fade-in on load animation | ✅ Implemented |
| Slide bounce on new event | ✅ Implemented |
| Modal pop animation | ✅ Implemented |
| Auto-scroll to latest event | ✅ Implemented (Bonus) |
| Mobile + Desktop responsive | ✅ Implemented |

---

## ✨ Features

### Core Features

- **Dynamic Timeline** - Horizontal scrollable timeline that expands as events are added
- **Event Types** - Support for Goals ⚽, Fouls 🔔, Yellow Cards 🟨, Red Cards 🟥, and VAR Reviews 📺
- **Rich Tooltips** - Contextual tooltips showing player name, event type, and minute
- **Detail Modals** - Click any event to see full details including description and assist info
- **Floating Animation** - Smooth floating effect on event bubbles for visual appeal

### Bonus Features

- **Auto-Scroll** - Automatically scrolls to the latest event every 5 seconds
- **Hover Pause** - Auto-scroll pauses when hovering over events
- **Mouse Wheel Navigation** - Scroll horizontally using the mouse wheel
- **Live Score Display** - Real-time scoreline in the top-right corner
- **Team Legend Icons** - Clickable icons showing event counts per team
- **Events List Modal** - Click legend icons to see all events of that type
- **Keyboard Navigation** - Press Escape to close modals
- **Live Event Simulation** - Demo mode generates events until 90+5 minutes

---

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Animation:** Framer Motion 11
- **Styling:** Tailwind CSS 4
- **Language:** TypeScript 5
- **Icons:** React Icons

---

## 📦 Installation

```bash
# Clone the repository
git clone <repository-url>
cd match_timeline

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the timeline.

---

## 📁 Project Structure

```
match_timeline/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Main page component
│   │   ├── layout.tsx        # Root layout
│   │   └── globals.css       # Global styles & scrollbar
│   ├── components/
│   │   └── MatchTimeline/
│   │       ├── index.ts              # Component exports
│   │       ├── MatchTimeline.tsx     # Main timeline component
│   │       ├── EventCircle.tsx       # Event bubble with tooltip
│   │       ├── LegendIcon.tsx        # Legend icon button
│   │       ├── GoalPost.tsx          # Goal post SVG
│   │       ├── Scoreline.tsx         # Score display component
│   │       ├── TeamLegend.tsx        # Team legend section
│   │       ├── EventDetailModal.tsx  # Event detail modal
│   │       └── EventsListModal.tsx   # Events list modal
│   ├── constants/
│   │   └── index.ts          # Timeline constants & config
│   ├── utils/
│   │   └── index.ts          # Utility functions
│   ├── data/
│   │   └── sampleEvents.ts   # Sample event data
│   └── types/
│       └── matchEvent.ts     # TypeScript interfaces
├── package.json
└── README.md
```

## 🔧 Configuration

Key constants in `src/constants/index.ts`:

```typescript
const MINUTE_WIDTH = 50;          // Pixels per minute
const MIN_TIMELINE_SPAN = 20;     // Initial visible minutes
const MAX_MATCH_MINUTE = 95;      // Match ends at 90+5
const AUTO_EVENT_INTERVAL = 3000; // Demo event interval (ms)
```

---




# Smart Task Management Dashboard

A production-quality, responsive, and accessible task management dashboard built with pure HTML5, CSS3, and Vanilla JavaScript.

## Overview
This project was developed as an internship assignment to demonstrate mastery of core frontend technologies. It provides a clean, modern interface for managing daily tasks with real-time statistics, search, and filtering capabilities.

## Features
- **Task Management**: Full CRUD functionality, including smooth **inline editing** (Enter to save, Escape to cancel).
- **Real-time Statistics**: Dashboard cards showing total tasks, completed vs pending, and completion percentage.
- **Search & Filters**: Live search and status-based filtering (All, Active, Completed).
- **Persistence**: Data is stored in `localStorage`, ensuring it survives browser refreshes.
- **Mobile-First Design**: Fully responsive across mobile, tablet, and desktop devices.
- **Accessibility**: Semantic HTML, keyboard navigation support, ARIA attributes, and screen reader announcements.
- **Visual Feedback**: Success notifications (toasts) and smooth animations for a polished UX.

## Technologies Used
- **HTML5**: Semantic structure and accessible forms.
- **CSS3**: Mobile-first design, CSS Grid, Flexbox, **Container Queries**, **`clamp()` fluid typography**, Custom Properties (Variables), and Animations.
- **JavaScript (ES6+)**: Modular logic, DOM manipulation, event delegation, and state management.
- **Google Fonts**: Inter and Montserrat for professional typography (2 families, 3 weights — per the brief's constraint).

## Folder Structure
```
P1/
│
├── index.html          # Main application entry point
├── README.md           # Project documentation
│
├── css/
│   └── styles.css      # Core styling and responsive layout
│
├── js/
│   └── app.js          # Application logic and state management
│
└── docs/
    ├── project-analysis.md   # Requirements analysis
    └── project-plan.md       # Architectural and design strategy
```

## Setup Instructions
1. Clone or download the repository.
2. Navigate to the `P1/` directory.
3. Open `index.html` in any modern web browser.
4. No build step or installation is required (Pure Vanilla implementation).

## Accessibility Notes
- **Semantic Landmarks**: Used `<header>`, `<nav>`, `<main>`, `<section>`, and `<footer>` for easy navigation by assistive technologies.
- **Keyboard Support**: All interactive elements (buttons, inputs, checkboxes) are reachable via `Tab`; a "Skip to main content" link is provided.
- **Focus Management**: Clear `:focus-visible` outlines on every interactive element; inline edits support `Enter` (save) and `Escape` (cancel).
- **ARIA**: `aria-live` regions for dynamic announcements, `aria-pressed` on filter toggles, `aria-current` on the active nav link, and `aria-label` for icon-only buttons.
- **Contrast (WCAG AA, verified)**: Text uses the deep mocha (`#6B5340`, ~7:1 on white) and deep teal (`#2B6B7A`) tones rather than the light brand accents; interactive borders meet the 3:1 non-text contrast rule (1.4.11). The light Mocha Mousse / Ethereal Blue brand colours are reserved for large surfaces and decorative accents.
- **Reduced Motion**: Honors `prefers-reduced-motion` by disabling animations and transitions.

## Responsive Design Notes
- **Mobile First**: Styles are written for mobile first; `min-width` media queries progressively enhance tablet (768px) and desktop (1024px) layouts.
- **Container Queries**: The statistics grid responds to the **space it actually occupies** (via `container-type: inline-size`), not just the viewport — reflowing from 1 → 2 → 4 columns.
- **Fluid Typography**: Headings, hero, and stat figures scale smoothly with `clamp()`, eliminating abrupt jumps between breakpoints (320px → 1440px+).
- **Flexible Components**: CSS Grid handles macro layout; Flexbox handles micro components (header, form, task rows).

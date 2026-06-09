# Smart Task Management Dashboard

A production-quality, responsive, and accessible task management dashboard built with pure HTML5, CSS3, and Vanilla JavaScript.

## Overview
This project was developed as an internship assignment to demonstrate mastery of core frontend technologies. It provides a clean, modern interface for managing daily tasks with real-time statistics, search, and filtering capabilities.

## Features
- **Task Management**: Full CRUD (Create, Read, Update, Delete) functionality for tasks.
- **Real-time Statistics**: Dashboard cards showing total tasks, completed vs pending, and completion percentage.
- **Search & Filters**: Live search and status-based filtering (All, Active, Completed).
- **Persistence**: Data is stored in `localStorage`, ensuring it survives browser refreshes.
- **Mobile-First Design**: Fully responsive across mobile, tablet, and desktop devices.
- **Accessibility**: Semantic HTML, keyboard navigation support, ARIA attributes, and screen reader announcements.
- **Visual Feedback**: Success notifications (toasts) and smooth animations for a polished UX.

## Technologies Used
- **HTML5**: Semantic structure and accessible forms.
- **CSS3**: Mobile-first design, CSS Grid, Flexbox, Custom Properties (Variables), and Animations.
- **JavaScript (ES6+)**: Modular logic, DOM manipulation, event delegation, and state management.
- **Google Fonts**: Inter and Montserrat for professional typography.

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
├── assets/             # Images and icons (placeholder)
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
- **Keyboard Support**: All interactive elements (buttons, inputs, checkboxes) are accessible via the `Tab` key.
- **Focus Management**: Clear visual focus indicators are provided for all interactive elements.
- **ARIA**: Used `aria-live` for dynamic announcements and `aria-label` for icon-only buttons.
- **Contrast**: Color palette chosen to ensure sufficient contrast for readability (WCAG AA).

## Responsive Design Notes
- **Mobile First**: Styles are defined for mobile devices first, with media queries adding complexity for larger screens.
- **Fluid Grids**: Used CSS Grid for the dashboard layout to ensure seamless transitions between breakpoints (320px to 1440px+).
- **Flexible Components**: Flexbox used for header, form, and task item alignment to handle varying content sizes.

# TaskFlow - Modern SaaS Landing Page

TaskFlow is a production-quality, responsive SaaS landing page built using clean, semantic HTML5, modern vanilla CSS3, and modular ES6 JavaScript. It features an interactive layout, smooth animations, dark/light theme options, local storage persistence, responsive forms with inline validations, and dynamic blog feed integration from JSONPlaceholder API with custom skeleton states.

## Table of Contents
- [Features](#features)
- [Folder Structure](#folder-structure)
- [Getting Started](#getting-started)
- [Lighthouse Optimization Notes](#lighthouse-optimization-notes)
- [Deployment Instructions](#deployment-instructions)
- [License](#license)

---

## Features

1. **Modern Hero Area**: Sticky glassmorphic navigation bar, theme toggler, and custom SVG animation.
2. **Curated Style System**: Custom CSS variables for beautiful light/dark theme shifts.
3. **Features Matrix**: 6 grid cards featuring interactive hover transitions and SVGs.
4. **Dynamic Pricing Plan**: starter, highlighted professional plan, and enterprise tier. Switchable monthly/annual pricing models with discounts.
5. **JSONPlaceholder Blog integration**: Asynchronous fetch of posts, skeleton loading animations, robust error states, and retry buttons.
6. **Accessible Contact Form**: Clean inline error messages, regular expression email verification, and ARIA screen reader properties.
7. **Responsive Out-of-the-Box**: Tailored fluid layouts using CSS Grid and Flexbox for Desktop, Tablet, and Mobile screens.

---

## Folder Structure

```
frontend-task/
├── index.html          # Core semantic markup, sections, and accessibility features
├── css/
│   ├── style.css       # Core variables, styling rules, typography, and theme tokens
│   └── responsive.css  # Media queries for tablet, mobile drawers, and columns
├── js/
│   └── app.js          # Theme loader, form validation, dynamic blog fetcher
├── images/             # Vector icons and interactive SVG assets
├── README.md           # Project documentation and deployment guides
└── .gitignore          # Version control file exclusions
```

---

## Getting Started

Since TaskFlow is a frontend-only application, you do not need a compilation step or backend server.

### Option 1: Local Development (Browser)
Double-click `index.html` to open the site directly in any web browser, or use VS Code's **Live Server** extension.

### Option 2: Node.js Dev Server
If you want to run it via local HTTP server:
```bash
# Install static server globally
npm install -g local-web-server

# Run inside project directory
ws
```

---

## Lighthouse Optimization Notes

This page has been structured to target a **100/100 Lighthouse Score**:

1. **Performance**:
   - Zero external libraries or bloated CSS frameworks.
   - Dynamic lazy-loading applied to content images.
   - Defer-loaded JavaScript (`app.js`) to guarantee fast initial paints.
   - System SVGs coded directly or optimized to prevent layout shifts (CLS).
2. **Accessibility (A11y)**:
   - Proper use of semantic wrappers (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`).
   - Standard ARIA states (`aria-expanded`, `aria-hidden`, `aria-describedby`, `aria-live`).
   - WCAG AA compliant color contrast ratio for readable headings, labels, and text across both dark and light modes.
   - Distinct, visible focus rings (`:focus-visible`) for complete keyboard navigation support.
3. **SEO**:
   - Single distinct `<h1>` tag with structured `<h2>` and `<h3>` nested hierarchy.
   - Rich Meta descriptions and page titles provided.
   - Crawl-friendly anchor tag links.

---

## Deployment Instructions

### Deploying to Netlify
1. Log in to your [Netlify Dashboard](https://app.netlify.com/).
2. Click **Add new site** -> **Deploy manually**.
3. Drag and drop the `frontend-task` folder (or upload the generated `frontend-task.zip` file directly).
4. Your site will be online in seconds!

### Deploying to GitHub Pages
1. Initialize git and push this project repository to GitHub.
2. In your repo, go to **Settings** -> **Pages**.
3. Select the `main` branch and `/ (root)` folder as the source.
4. Click **Save**. Your site will build and publish within minutes.

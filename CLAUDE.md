# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Multi-page vanilla JavaScript web application template using Vite as the build tool. This is an educational template for building vanilla JS projects without framework complexity.

## Commands

- `npm run dev` - Start development server (localhost:5173)
- `npm run build` - Production build to `dist/` directory
- `npm run preview` - Preview production build locally

No test or lint commands are configured.

## Architecture

### Directory Structure

- `src/` - Source root (Vite root directory)
  - `*.html` - Page entry points (index.html, page-2.html, page-3.html)
  - `main.js` - JavaScript entry point
  - `css/` - Modular CSS files imported via `styles.css`
  - `partials/` - Reusable HTML components (header, footer, etc.)
  - `img/` - Image assets
  - `public/` - Static assets (favicon)

### Key Patterns

**HTML Partials:** Uses `vite-plugin-html-inject` for component inclusion:
```html
<load src="partials/header.html" />
```

**CSS Architecture:** Mobile-first modular CSS. Master stylesheet `src/css/styles.css` imports all partials. PostCSS auto-sorts media queries for mobile-first output.

**Multi-page Setup:** Vite configured to build all `src/*.html` files as separate entry points via glob pattern in `vite.config.js`.

## Deployment

GitHub Actions automatically deploys to GitHub Pages on push to `main` branch. Build output goes to `gh-pages` branch.

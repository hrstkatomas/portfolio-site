# Ralph Agent Instructions

## Overview

Ralph is an autonomous AI agent loop that runs claude code repeatedly until all PRD items are complete. Each iteration is a fresh claude code instance with clean context.

## Commands

```bash
# Run Ralph (from your project that has prd.json)
./ralph.sh [max_iterations]
```

## Key Files

- `ralph.sh` - The bash loop that spawns fresh claude code instances
- `prompt.md` - Instructions given to each Amp instance
- `prd.json.example` - Example PRD format

## Patterns

- Each iteration spawns a fresh claude code instance with clean context
- Memory persists via git history, `progress.txt`, and `prd.json`
- Stories should be small enough to complete in one context window
- Always update AGENTS.md with discovered patterns for future iterations

## Critical Constraints

### DO NOT Run Persistent Server Processes

- **NEVER** run `npm run dev`, `npm run start`, or any long-running server commands
- These commands block the Ralph loop and prevent progression to next tasks
- Development servers are persistent processes that will halt autonomous workflow
- Use `npm run build` for verification instead - it completes and exits
- Manual browser testing should be done outside the Ralph loop after all stories complete

## Discovered Patterns (US-002)

### Hero Section Best Practices

- Use `min-h-screen` to ensure full viewport height for hero sections
- Apply `scroll-smooth` class to `<html>` for smooth scroll behavior
- Use `backdrop-blur-sm` with `bg-background/80` for semi-transparent glass effect
- Layer with `relative z-10` for content and prepare for 3D background at `z-0`
- Use `animate-bounce` for scroll indicators to draw attention

### Component Structure

- Keep hero sections client-side (`"use client"`) for interactivity
- Use semantic HTML with proper ARIA labels for accessibility
- Responsive typography: use `text-5xl sm:text-6xl md:text-7xl` pattern for scaling

### Next.js Typography

- Import Google Fonts from `next/font/google` for optimal loading
- Apply font className to `<body>` tag in layout for consistent typography
- Inter font works well for modern developer portfolios

## Discovered Patterns (US-004)

### Lazy Loading 3D Scenes

- Use `next/dynamic` with `{ ssr: false }` to prevent server-side rendering of 3D components
- Implement `useState` + `useEffect` pattern to delay 3D loading until after component mount
- This ensures hero content is visible immediately while 3D scene loads progressively
- Page component must be client-side (`"use client"`) when using hooks for lazy loading

### 3D Background Positioning

- Use `fixed inset-0 z-0` for full-viewport 3D background that stays in place on scroll
- Apply `z-10` to content sections (hero, CV, etc.) to layer them above 3D background
- Add `relative` class to parent container when layering sections
- Fixed positioning keeps 3D scene visible behind scrolling content

### Dynamic Imports Pattern

```tsx
const ThreeBackground = dynamic(
  () => import('@/components/three-background').then(mod => ({ default: mod.ThreeBackground })),
  { ssr: false }
);
```

- Named export requires `.then(mod => ({ default: mod.ComponentName }))` transform
- `{ ssr: false }` prevents hydration issues with browser-only APIs (WebGL)
- Component loads only on client, reducing initial bundle size

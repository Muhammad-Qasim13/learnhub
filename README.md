# LearnHub — Online Course Platform

A complete, production-quality front-end for an online learning platform (in the spirit of Coursera / Udemy / Skillshare), built with React + Vite, React Router, and Bootstrap 5. All data is mocked and persisted to `localStorage` — there is no backend.

## Tech stack

- React 18 + Vite
- React Router DOM (client-side routing)
- Bootstrap 5 (grid + base resets only — all visual design is a custom design system on top)
- Bootstrap Icons
- Plain CSS with a token-based design system (`src/styles/variables.css`)
- `localStorage` for all persistence (auth, enrollments, progress, wishlist, achievements, certificates, theme)

No TypeScript, Redux, backend, or UI kits (Tailwind/MUI/Chakra) are used, per the project brief.

## Getting started

```bash
npm install
npm run dev       # start local dev server (http://localhost:5173)
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Deploying

The `dist/` folder produced by `npm run build` is fully static and can be deployed to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, S3, etc.). `vite.config.js` uses a relative `base: './'` so the build works from any subpath without extra configuration.

- **Netlify / Vercel:** point the build command to `npm run build` and the publish directory to `dist`.
- **GitHub Pages / any static file server:** just upload the contents of `dist/` as-is.

Because this is a client-rendered SPA using client-side routing, configure your host to redirect unknown paths to `index.html` (a `_redirects` file with `/* /index.html 200` works for Netlify; most hosts have an equivalent "SPA fallback" setting).

## Demo account

There's no seeded demo account by default — click **Sign Up** to create one (data is stored only in your browser's `localStorage`). The Login page also has a "Fill demo login" shortcut that pre-fills a sample email/password if you'd like to register that combination once and reuse it.

## Project structure

```
src/
  components/   Reusable UI building blocks (Navbar, CourseCard, Modal, Toasts, etc.)
  pages/        Route-level pages (Home, Courses, Dashboard, Profile, ...)
  context/      React Context providers (Auth, Data/enrollments, Theme, Toast)
  hooks/        Custom hooks (useLocalStorage, useCountUp, useReveal, useScrollPosition)
  data/         Mock course/instructor/testimonial/FAQ content
  utils/        Formatters and form validators
  styles/       Design tokens + global/component/layout/animation CSS
```

## Features

- 15 pages: Home, Courses, Course Details, Dashboard, My Learning, Achievements, Certificates, Wishlist, About, Contact, FAQ, Profile, Login, Register, 404
- Full auth flow (register/login/logout) backed by `localStorage`, with protected routes
- Course search, category/difficulty/price/duration/rating filters, sorting, grid/list toggle, pagination
- Enrollment, progress tracking, XP/streak system, badge/achievement unlocking
- Auto-generated certificates on course completion, with a printable/downloadable HTML certificate
- Wishlist with persistent state
- In-app notifications (bell dropdown) for badge unlocks and certificates earned
- Course review submission (star rating + comment) for enrolled learners
- Dark / light theme toggle
- Responsive down to mobile, glassmorphism, hover/scroll-reveal animations, animated counters and progress bars

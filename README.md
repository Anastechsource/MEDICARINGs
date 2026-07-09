# Medicare — React Landing Page

A pixel-focused, fully responsive recreation of the Medicare healthcare landing page design, built with React + Vite + Styled Components.

**Live Demo:** _add your Vercel/Netlify URL here after deployment_
**Repository:** _add your GitHub URL here_

---

## Tech Stack

- **React 19** (functional components + hooks only)
- **Vite** — build tool / dev server
- **Styled Components** — CSS-in-JS, theme-driven design tokens
- **No CSS frameworks / UI kits** — every component is hand-built and reusable

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Install & Run

```bash
# 1. Clone the repo
git clone <your-repo-url>
cd medicare-landing

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
# → open http://localhost:5173

# 4. Build for production
npm run build

# 5. Preview the production build locally
npm run preview
```

## Project Structure

```
medicare-landing/
├── src/
│   ├── components/
│   │   ├── ui/                # Shared primitives (Button, Container, Section)
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Features.jsx       # "Discover Our Benefits & Features"
│   │   ├── TrustedBy.jsx      # Company logo strip
│   │   ├── Consultants.jsx    # "Collaborate with our best consultant"
│   │   ├── ConsultOnline.jsx  # Map card + additional features checklist
│   │   ├── CTABanner.jsx      # Purple newsletter CTA banner
│   │   └── Footer.jsx
│   ├── styles/
│   │   ├── theme.js           # Design tokens: colors, type scale, radius, shadows
│   │   └── GlobalStyle.js     # Global reset + base typography
│   ├── App.jsx                # Composes all sections
│   └── main.jsx                # React entry point
├── index.html
└── package.json
```

## Implementation Approach

1. **Design tokens first.** All colors, font stacks, spacing, radii, and shadows live in `src/styles/theme.js` as a single source of truth, injected via `ThemeProvider`. This keeps every component consistent and makes future re-theming (e.g. dark mode) a one-file change.
2. **Component-per-section.** Each section of the design (Hero, Features, Consultants, etc.) is its own component, composed together in `App.jsx`. Shared visual patterns (buttons, section headings, containers) were extracted into `components/ui/` so they're reused rather than duplicated.
3. **Mobile-first responsive grids.** Layout uses CSS Grid/Flexbox with breakpoints defined in the theme (`mobile`, `tablet`, `desktop`). Multi-column sections collapse to a single column on smaller screens, and the navbar switches to a toggled mobile menu.
4. **Semantic HTML & accessibility.** Proper use of `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`; decorative elements are marked `aria-hidden`; interactive controls have accessible labels; focus states are visible (`:focus-visible`); `prefers-reduced-motion` is respected.
5. **Interaction & polish.** Smooth scrolling is enabled for in-page anchor links, and cards/buttons have subtle hover lift/shadow transitions for tactile feedback without being distracting.
6. **No unnecessary libraries.** No UI kit, no icon library — icons are inline SVG/emoji/CSS shapes to keep the bundle lean. `react-router-dom` was intentionally omitted since this is a single-page site with anchor-link navigation only.

## Notes on the Reference Design

The hero photo and company logos in the original reference are stock imagery; in this implementation they've been replaced with original illustrated placeholders (SVG avatar shape, dashed mock-frames, and text-based logo cards) so the deliverable contains no third-party copyrighted assets, while preserving the same layout, proportions, and visual rhythm as the reference.

## Deployment

**Vercel**
```bash
npm install -g vercel
vercel
```

**Netlify**
```bash
npm run build
# then drag-and-drop the `dist/` folder into Netlify,
# or connect the GitHub repo with build command `npm run build` and publish directory `dist`
```

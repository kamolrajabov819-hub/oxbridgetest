# Oxbridge International School Website

## Overview

This is the public-facing website for Oxbridge International School, an IB World School in Tashkent, Uzbekistan serving students ages 2–18. The site is a multi-page, content-rich marketing and informational website built as a single-page application (SPA) with React. It showcases the school's programs (Early Years, Primary, High School), two campus locations (Mirzo-Ulugbek and Yashnobod), admissions process, tuition information, team profiles, graduate outcomes, careers, and contact details. The site supports three languages (English, Russian, Uzbek) and features premium animations and a sophisticated design system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Stack
- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite with SWC (via `@vitejs/plugin-react-swc`) for fast compilation
- **Routing:** React Router DOM for client-side navigation with defined routes in `src/App.tsx`
- **Styling:** Tailwind CSS with a custom design system built on CSS custom properties. The color system uses a sophisticated premium palette (deep navy, rich burgundy, muted gold) defined as CSS variables in `src/index.css` and extended in `tailwind.config.ts`
- **UI Components:** shadcn/ui component library built on Radix UI primitives. Components live in `src/components/ui/` and are configured via `components.json`
- **Animations:** Framer Motion for scroll-based animations, parallax effects, page transitions, and micro-interactions
- **State Management:** TanStack React Query for server state (though no backend API is currently connected). Local component state via React hooks

### Internationalization (i18n)
- **Library:** i18next with react-i18next
- **Languages:** English (`en.json`), Russian (`ru.json`), Uzbek (`uz.json`) stored in `src/locales/`
- **Persistence:** Language preference saved to `localStorage`
- All user-facing text uses translation keys via the `t()` function

### Project Structure
```
src/
├── components/          # Reusable UI components
│   ├── ui/              # shadcn/ui base components (button, toast, etc.)
│   ├── agegroup/        # Components for age-group pages (Early Years, Primary, High School)
│   ├── animations/      # FadeIn, CountUp, Parallax, ScrollProgress
│   ├── audio/           # Student voice audio player components
│   ├── campus/          # Campus page components (hero, gallery, map, etc.)
│   ├── cards/           # Card components (TeamMemberCard, etc.)
│   ├── content/         # Content page layout components (ContentPageLayout, InteriorHero, etc.)
│   ├── cta/             # Call-to-action components (FloatingCTA, FinalCTA)
│   ├── journey/         # Growth journey timeline components
│   ├── layout/          # Footer and layout wrappers
│   └── worries/         # Parent worries/FAQ section
├── data/                # Static data files (glossary, journey milestones, team, student voices, parent worries)
├── hooks/               # Custom hooks (useInView, useIsMobile, useToast)
├── lib/                 # Utility functions (cn for className merging)
├── locales/             # i18n translation JSON files
├── pages/               # Page-level components mapped to routes
└── test/                # Test setup and test files
```

### Design System
- Custom color tokens following a "Sophisticated Premium" palette with navy (primary), burgundy (secondary), and muted gold (accent)
- Three journey-stage colors for Early Years, Primary, and High School
- Pathway colors for IB and Russian curriculum tracks
- Typography uses Playfair Display (serif, for headings) and Inter (sans-serif, for body)
- CSS variables defined in `:root` in `src/index.css` and consumed by Tailwind via `tailwind.config.ts`

### Page Architecture
- Each page imports `Header` and `Footer` layout components
- Content pages use reusable layout wrappers like `ContentPageLayout` (with sidebar navigation) or compose their own layout with `InteriorHero`
- Age-group pages (Early Years, Primary, High School) share a common component pattern: `AgeGroupHero` → `CurriculumTabs` → `PhilosophySection` → `DayInLife` → `SupportSystem` → `FeaturedEducators` → `FacilitiesPreview` → `TuitionPreview` → `AgeGroupCTA` → `RelatedLinks`

### Testing
- **Framework:** Vitest with jsdom environment
- **Setup:** `src/test/setup.ts` configures jest-dom matchers and mocks `window.matchMedia`
- **Run:** `npm test` or `npm run test:watch`

### Development Server
- Configured on `0.0.0.0:5000` with HMR overlay disabled
- Path alias `@/` maps to `./src/` for clean imports

### No Backend / Database
- This is a purely frontend application with no backend server, API, or database
- All content is static, stored in TypeScript data files and JSON translation files
- No authentication or authorization system exists

## External Dependencies

### Core Libraries
- **React 18** — UI framework
- **React Router DOM** — Client-side routing
- **Framer Motion** — Animation library for scroll effects, transitions, and micro-interactions
- **i18next / react-i18next** — Internationalization framework
- **TanStack React Query** — Async state management (currently unused but available for future API integration)

### UI Libraries
- **Radix UI** — Full suite of accessible, unstyled UI primitives (dialog, dropdown, tabs, accordion, tooltip, etc.)
- **shadcn/ui** — Pre-built component patterns on top of Radix UI
- **Lucide React** — Icon library
- **class-variance-authority (CVA)** — Component variant management
- **clsx + tailwind-merge** — Conditional and conflict-free className composition
- **cmdk** — Command palette component
- **embla-carousel-react** — Carousel/slider component
- **date-fns** — Date utility library
- **input-otp** — OTP input component

### Build & Dev Tools
- **Vite** — Build tool and dev server
- **TypeScript** — Type safety (configured with relaxed strictness: `noImplicitAny: false`, `strict: false`)
- **Tailwind CSS** — Utility-first CSS framework
- **PostCSS + Autoprefixer** — CSS processing
- **ESLint** — Linting with React hooks and refresh plugins
- **Vitest** — Unit testing framework
- **lovable-tagger** — Development-only component tagging plugin (from Lovable.dev platform)

### External Services
- **Google Fonts** — Playfair Display and Inter fonts loaded via CSS `@import`
- **Unsplash** — Placeholder images referenced via URLs in component data (not a formal integration)
- No analytics, CMS, form submission, or payment services are currently integrated
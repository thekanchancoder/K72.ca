# K72.ca - Project Overview

K72.ca is a high-performance, visually rich agency website built with **React 19**, **Vite**, and **Tailwind CSS**. It emphasizes smooth user experience and cinematic transitions through the integration of **GSAP** and **Lenis**.

## Core Technologies
- **Frontend Framework:** React 19 (Vite)
- **Styling:** Tailwind CSS (via `@tailwindcss/vite` plugin)
- **Animations:** GSAP (`gsap`, `@gsap/react`)
- **Smooth Scrolling:** Lenis (`@studio-freight/lenis`)
- **Routing:** React Router v7 (`react-router-dom`)

## Key Architecture & Features
- **Global Layout & Transitions:** 
    - `src/main.jsx`: Wraps the application in `BrowserRouter`, `Stairs` (transitions), and `Navcontext`.
    - `src/components/common/Stairs.jsx`: Implements a staggered "staircase" page transition effect using GSAP, triggered on every route change.
- **Smooth Scrolling:**
    - `src/components/SmoothScroll.jsx`: Initializes Lenis and synchronizes it with GSAP's `ScrollTrigger` for high-performance scroll-based animations.
- **Navigation:**
    - `src/components/Navigation/Navbar.jsx`: Standard navigation bar.
    - `src/components/Navigation/FullscreenNav.jsx`: An overlay navigation menu managed by `src/context/Navcontext.jsx`.
- **Component Organization:**
    - Organized by feature: `Agence`, `Home`, `Navigation`, `Projects`.
    - `src/pages/`: Contains the main route entries (Home, Agence, Projects).

## Getting Started

### Development
```bash
npm install
npm run dev
```

### Build & Production
```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Linting
```bash
npm run lint
```

## Development Conventions
- **Hooks-First:** Heavily utilizes React Hooks (`useEffect`, `useRef`, `useContext`) and GSAP's `useGSAP` hook for side effects and animations.
- **Clean Animations:** Animation logic is typically decoupled into specialized components like `Stairs` and `SmoothScroll`.
- **Global State:** Navigation visibility and related states are managed via React Context in `src/context/Navcontext.jsx`.

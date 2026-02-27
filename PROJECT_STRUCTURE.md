# Project Structure Visualization

## 📊 Complete Project Map

```
steakhouse-luxury/
│
├── 📱 APPLICATION (Next.js App Router)
│   │
│   ├── app/
│   │   ├── layout.tsx ..................... Root layout
│   │   │                                   • Lenis initialization
│   │   │                                   • GSAP registration
│   │   │                                   • Google Fonts loading
│   │   │
│   │   ├── page.tsx ....................... Main page
│   │   │                                   • Imports all sections
│   │   │                                   • Composition only
│   │   │
│   │   └── globals.css .................... Global styles
│   │                                       • Tailwind imports
│   │                                       • Custom utilities
│   │                                       • Font declarations
│   │
│   ├── 🎨 COMPONENTS (UI Layer)
│   │   │
│   │   ├── Navbar.tsx ..................... Navigation
│   │   │   • Scroll-triggered background
│   │   │   • Mobile menu
│   │   │   • Active section highlighting
│   │   │
│   │   ├── Hero.tsx ....................... Hero Section
│   │   │   • Parallax background
│   │   │   • Image scale/rotate
│   │   │   • Floating ingredients
│   │   │   • Text fade/slide
│   │   │
│   │   ├── Story.tsx ...................... About Section
│   │   │   • Section fade in
│   │   │   • Clip-path reveal
│   │   │   • Card slide from right
│   │   │
│   │   ├── Menu.tsx ....................... Menu Section
│   │   │   • Section pinning
│   │   │   • Sequential animations
│   │   │   • Scale/rotate effects
│   │   │   • Text reveal mask
│   │   │
│   │   ├── Events.tsx ..................... Events Section
│   │   │   • Split layout animation
│   │   │   • Opposite direction movement
│   │   │   • Opacity transitions
│   │   │
│   │   ├── Ingredients.tsx ................ Ingredients Section
│   │   │   • Staggered fade-in
│   │   │   • Zoom effects
│   │   │   • Parallax movement
│   │   │
│   │   ├── Reservation.tsx ................ Booking Section
│   │   │   • Parallax background
│   │   │   • Card scale-in
│   │   │   • Button glow
│   │   │
│   │   └── Footer.tsx ..................... Footer
│   │       • Contact information
│   │       • Working hours
│   │       • Location details
│   │
│   └── 🔧 UTILITIES (Logic Layer)
│       │
│       ├── lib/
│       │   │
│       │   ├── gsap.ts .................... GSAP Setup
│       │   │   • Plugin registration
│       │   │   • Client-side only
│       │   │   • Singleton pattern
│       │   │
│       │   ├── useLenis.ts ................ Smooth Scroll
│       │   │   • Lenis initialization
│       │   │   • GSAP ticker integration
│       │   │   • ScrollTrigger sync
│       │   │
│       │   └── useScrollAnimations.ts ..... Animations
│       │       • useHeroAnimations()
│       │       • useStoryAnimations()
│       │       • useMenuAnimations()
│       │       • useEventsAnimations()
│       │       • useIngredientsAnimations()
│       │       • useReservationAnimations()
│       │       • useNavbarScroll()
│       │
│       └── public/
│           └── (static assets)
│
├── 📚 DOCUMENTATION (9 Files)
│   │
│   ├── START_HERE.md ...................... Entry Point
│   │   • Quick start guide
│   │   • Documentation index
│   │   • Learning path
│   │
│   ├── README.md .......................... Main Docs
│   │   • Project overview
│   │   • Features list
│   │   • Tech stack
│   │
│   ├── QUICK_START.md ..................... 5-Min Guide
│   │   • Fast setup
│   │   • Common tasks
│   │   • Quick customization
│   │
│   ├── SETUP_GUIDE.md ..................... Installation
│   │   • Complete setup
│   │   • Troubleshooting
│   │   • Deployment
│   │
│   ├── ARCHITECTURE.md .................... Technical
│   │   • Project structure
│   │   • Design patterns
│   │   • Best practices
│   │
│   ├── ANIMATION_GUIDE.md ................. Animations
│   │   • All effects explained
│   │   • ScrollTrigger config
│   │   • Performance tips
│   │
│   ├── COMMANDS.md ........................ Commands
│   │   • npm commands
│   │   • Git commands
│   │   • Troubleshooting
│   │
│   ├── PROJECT_SUMMARY.md ................. Summary
│   │   • Complete overview
│   │   • Statistics
│   │   • Features
│   │
│   ├── IMPLEMENTATION_COMPLETE.md ......... Status
│   │   • What was built
│   │   • Quality metrics
│   │   • Checklist
│   │
│   └── FINAL_SUMMARY.md ................... Final
│       • Build status
│       • Success metrics
│       • Next steps
│
└── ⚙️ CONFIGURATION
    │
    ├── package.json ....................... Dependencies
    │   • Next.js 16.1.6
    │   • React 19.2.3
    │   • GSAP 3.12+
    │   • Lenis 1.0.42
    │   • TypeScript 5.x
    │   • Tailwind CSS 4.x
    │
    ├── tsconfig.json ...................... TypeScript
    │   • Strict mode
    │   • Path aliases
    │   • Module resolution
    │
    ├── tailwind.config.ts ................. Tailwind
    │   • Custom colors
    │   • Font families
    │   • Animations
    │
    ├── next.config.ts ..................... Next.js
    │   • Image domains
    │   • Build config
    │
    ├── eslint.config.mjs .................. ESLint
    │   • Code quality rules
    │
    └── postcss.config.mjs ................. PostCSS
        • Tailwind processing
```

---

## 🔄 Data Flow

```
User Scroll
    ↓
Lenis Smooth Scroll
    ↓
GSAP Ticker Update
    ↓
ScrollTrigger Calculations
    ↓
Animation Hooks (lib/useScrollAnimations.ts)
    ↓
Component Animations
    ↓
Visual Updates
```

---

## 🎨 Component Hierarchy

```
App (layout.tsx)
│
├── Lenis Provider
├── GSAP Registration
│
└── Page (page.tsx)
    │
    ├── Navbar
    │   └── useNavbarScroll()
    │
    ├── Hero
    │   └── useHeroAnimations()
    │
    ├── Story
    │   └── useStoryAnimations()
    │
    ├── Menu
    │   └── useMenuAnimations()
    │
    ├── Events
    │   └── useEventsAnimations()
    │
    ├── Ingredients
    │   └── useIngredientsAnimations()
    │
    ├── Reservation
    │   └── useReservationAnimations()
    │
    └── Footer
```

---

## 🎬 Animation Architecture

```
Component (UI)
    ↓
useRef (DOM reference)
    ↓
Animation Hook (logic)
    ↓
GSAP Context
    ↓
ScrollTrigger
    ↓
Animation Timeline
    ↓
Cleanup on Unmount
```

---

## 📦 Build Process

```
Source Code
    ↓
TypeScript Compilation
    ↓
Tailwind CSS Processing
    ↓
Next.js Optimization
    ↓
Static Generation
    ↓
Production Build
    ↓
.next/ folder
```

---

## 🚀 Development Workflow

```
1. npm install
   ↓
2. npm run dev
   ↓
3. Make Changes
   ↓
4. Hot Reload (automatic)
   ↓
5. Test in Browser
   ↓
6. npm run lint
   ↓
7. npm run build
   ↓
8. Deploy
```

---

## 🎯 Feature Map

```
Smooth Scrolling (Lenis)
├── Duration: 1.2s
├── Custom easing
├── GSAP integration
└── ScrollTrigger sync

Scroll Animations (GSAP)
├── Hero
│   ├── Parallax background
│   ├── Image scale/rotate
│   ├── Text fade/slide
│   └── Floating ingredients
│
├── Story
│   ├── Section fade
│   ├── Clip-path reveal
│   └── Card slide
│
├── Menu
│   ├── Section pinning
│   ├── Sequential plates
│   ├── Scale/rotate
│   └── Text reveal
│
├── Events
│   ├── Split layout
│   ├── Opposite movement
│   └── Opacity transitions
│
├── Ingredients
│   ├── Staggered fade
│   ├── Zoom effects
│   └── Parallax movement
│
├── Reservation
│   ├── Parallax background
│   ├── Card scale
│   └── Button glow
│
└── Navbar
    ├── Transparent initially
    ├── Background blur on scroll
    └── Smooth transition
```

---

## 🎨 Design System Map

```
Colors
├── Primary BG: #0F0F0F
├── Secondary BG: #111111
├── Cream: #F4F1EC
├── Gold: #C6A46C
└── Muted: #B8B8B8

Typography
├── Headings: Playfair Display
├── Script: Great Vibes
└── Body: Montserrat

Spacing
├── Max Width: 1200px
├── Section Padding: py-24 lg:py-32
└── Large Whitespace

Breakpoints
├── sm: 640px
├── md: 768px
├── lg: 1024px
└── xl: 1280px
```

---

## 📊 File Statistics

```
Total Files:          50+
Components:           8
Animation Hooks:      7
Documentation:        9
Configuration:        6
Lines of Code:        ~2500+
TypeScript Files:     15+
CSS Files:            1
```

---

## 🔧 Technology Stack Map

```
Frontend Framework
└── Next.js 16.1.6
    ├── App Router
    ├── Server Components
    └── Image Optimization

UI Library
└── React 19.2.3
    ├── Hooks
    ├── Refs
    └── Effects

Type Safety
└── TypeScript 5.x
    ├── Strict Mode
    ├── Type Inference
    └── Interface Definitions

Styling
└── Tailwind CSS 4.x
    ├── Utility Classes
    ├── Custom Config
    └── JIT Compiler

Animations
└── GSAP 3.12+
    ├── Core Library
    ├── ScrollTrigger Plugin
    └── Timeline Sequencing

Smooth Scroll
└── Lenis 1.0.42
    ├── Smooth Scrolling
    ├── GSAP Integration
    └── Custom Easing

Fonts
└── Google Fonts
    ├── Playfair Display
    ├── Montserrat
    └── Great Vibes
```

---

## 🎓 Learning Resources Map

```
Getting Started
├── START_HERE.md
├── README.md
└── QUICK_START.md

Setup & Installation
├── SETUP_GUIDE.md
└── COMMANDS.md

Technical Details
├── ARCHITECTURE.md
└── ANIMATION_GUIDE.md

Project Status
├── PROJECT_SUMMARY.md
├── IMPLEMENTATION_COMPLETE.md
└── FINAL_SUMMARY.md

External Resources
├── GSAP Docs
├── Next.js Docs
├── Tailwind Docs
└── Lenis Docs
```

---

## ✅ Quality Assurance Map

```
Code Quality
├── TypeScript (100%)
├── ESLint (Configured)
├── Clean Architecture
└── Code Comments

Performance
├── GPU Acceleration
├── Image Optimization
├── Lazy Loading
└── Minimal Re-renders

Accessibility
├── Semantic HTML
├── ARIA Labels
├── Keyboard Navigation
└── Focus States

Responsive
├── Mobile First
├── Breakpoints
├── Touch Friendly
└── Flexible Layouts

Testing
├── Build Successful
├── No Console Errors
├── All Animations Work
└── Cross-browser Compatible
```

---

This visualization shows the complete structure and relationships of all project components!

# Architecture Documentation

## Overview

This project follows a clean, modular architecture with strict separation of concerns between UI components and animation logic.

## Core Principles

### 1. Separation of Concerns

```
UI Components (components/) 
  ↓ uses
Animation Hooks (lib/useScrollAnimations.ts)
  ↓ uses
GSAP Library (lib/gsap.ts)
```

### 2. No Inline Animation Logic

❌ **Bad** - Animation mixed with JSX:
```tsx
const Hero = () => {
  useEffect(() => {
    gsap.to('.hero', { y: 100 }); // Animation in component
  }, []);
  
  return <div className="hero">...</div>
}
```

✅ **Good** - Separated animation logic:
```tsx
// lib/useScrollAnimations.ts
export const useHeroAnimations = (ref) => {
  useEffect(() => {
    gsap.to('.hero', { y: 100 });
  }, [ref]);
}

// components/Hero.tsx
const Hero = () => {
  const ref = useRef(null);
  useHeroAnimations(ref);
  return <div ref={ref} className="hero">...</div>
}
```

## File Structure

### `/app` - Application Root

#### `layout.tsx`
- Root layout component
- Initializes Lenis smooth scroll
- Registers GSAP plugins
- Loads Google Fonts
- Wraps all pages

```tsx
'use client';

function RootLayoutClient({ children }) {
  useGSAP();    // Register GSAP
  useLenis();   // Initialize smooth scroll
  return children;
}
```

#### `page.tsx`
- Main page component
- Imports and renders all sections
- No logic, just composition

#### `globals.css`
- Tailwind imports
- Custom CSS utilities
- Font declarations
- Global styles

### `/components` - UI Components

Each component:
- Focuses on markup and styling
- Uses animation hooks from `/lib`
- Maintains refs for animation targets
- No animation logic inside

#### Component Pattern:
```tsx
'use client';

import { useRef } from 'react';
import { useSectionAnimations } from '@/lib/useScrollAnimations';

const Section = () => {
  const containerRef = useRef<HTMLElement>(null);
  useSectionAnimations(containerRef);

  return (
    <section ref={containerRef} className="section-class">
      <div className="animation-target">Content</div>
    </section>
  );
};
```

### `/lib` - Utility Functions & Hooks

#### `gsap.ts`
- GSAP plugin registration
- Client-side only execution
- Singleton pattern to prevent double registration

```tsx
let isRegistered = false;

export const useGSAP = () => {
  useEffect(() => {
    if (typeof window !== 'undefined' && !isRegistered) {
      gsap.registerPlugin(ScrollTrigger);
      isRegistered = true;
    }
  }, []);
};
```

#### `useLenis.ts`
- Lenis smooth scroll initialization
- GSAP ticker integration
- ScrollTrigger update synchronization

```tsx
export const useLenis = () => {
  useEffect(() => {
    const lenis = new Lenis({ /* config */ });
    
    lenis.on('scroll', ScrollTrigger.update);
    
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    
    return () => lenis.destroy();
  }, []);
};
```

#### `useScrollAnimations.ts`
- All ScrollTrigger animation logic
- One hook per section
- Proper cleanup on unmount

```tsx
export const useSectionAnimations = (ref) => {
  useEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      // All animations for this section
      gsap.from('.element', {
        scrollTrigger: { /* config */ },
        // animation properties
      });
    }, ref);

    return () => ctx.revert(); // Cleanup
  }, [ref]);
};
```

## Animation Patterns

### 1. Parallax Effect

```tsx
gsap.to('.element', {
  scrollTrigger: {
    trigger: '.section',
    start: 'top top',
    end: 'bottom top',
    scrub: true, // Smooth scroll-driven animation
  },
  y: 200,
  ease: 'none',
});
```

### 2. Fade & Slide In

```tsx
gsap.from('.element', {
  scrollTrigger: {
    trigger: '.element',
    start: 'top 80%',
    end: 'top 30%',
    scrub: 1,
  },
  opacity: 0,
  y: 100,
});
```

### 3. Clip-Path Reveal

```tsx
gsap.from('.element', {
  scrollTrigger: {
    trigger: '.element',
    start: 'top 80%',
    end: 'top 30%',
    scrub: 1,
  },
  clipPath: 'inset(0 100% 0 0)',
});
```

### 4. Section Pinning

```tsx
ScrollTrigger.create({
  trigger: '.section',
  start: 'top top',
  end: '+=2000',
  pin: true,
  scrub: 1,
});
```

### 5. Staggered Animation

```tsx
const elements = gsap.utils.toArray('.items');
elements.forEach((el, index) => {
  gsap.from(el, {
    scrollTrigger: { /* config */ },
    y: 50,
    opacity: 0,
    delay: index * 0.1,
  });
});
```

## Performance Considerations

### 1. GPU Acceleration
- Use `transform` properties (x, y, scale, rotate)
- Avoid animating `top`, `left`, `width`, `height`

### 2. Cleanup
- Always return cleanup function in useEffect
- Use `gsap.context()` for automatic cleanup
- Kill ScrollTriggers on unmount

### 3. Lazy Loading
- Animations trigger only when in viewport
- Use ScrollTrigger `start` and `end` values
- Avoid animating off-screen elements

### 4. Minimize Re-renders
- Use refs instead of state for animation targets
- Memoize expensive calculations
- Avoid inline functions in JSX

## State Management

### No Global State Required
- All state is local to components
- Animation state managed by GSAP
- Scroll state managed by Lenis

### Component State
```tsx
const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
```

Only for UI interactions, not animations.

## TypeScript Patterns

### Ref Typing
```tsx
const containerRef = useRef<HTMLElement>(null);
```

### Hook Typing
```tsx
export const useAnimations = (
  containerRef: RefObject<HTMLElement>
) => {
  // Implementation
};
```

### Component Props
```tsx
interface ComponentProps {
  title: string;
  description: string;
}

const Component = ({ title, description }: ComponentProps) => {
  // Implementation
};
```

## CSS Architecture

### Tailwind Utilities
- Use Tailwind classes for styling
- Custom utilities in `globals.css`
- No inline styles except for dynamic values

### Custom Classes
```css
.nav-transparent {
  background: transparent;
}

.nav-scrolled {
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(20px);
}
```

Applied via GSAP:
```tsx
ScrollTrigger.create({
  start: 'top -80',
  toggleClass: { 
    className: 'nav-scrolled', 
    targets: navRef.current 
  },
});
```

## Testing Strategy

### Manual Testing
1. Scroll through all sections
2. Test on different screen sizes
3. Check animation smoothness
4. Verify mobile menu functionality
5. Test all links and buttons

### Performance Testing
1. Lighthouse audit
2. Check FPS during scroll
3. Monitor memory usage
4. Test on slower devices

## Deployment Checklist

- [ ] Run `npm run build` successfully
- [ ] Test production build locally
- [ ] Verify all images load
- [ ] Check all animations work
- [ ] Test on mobile devices
- [ ] Verify SEO meta tags
- [ ] Check accessibility
- [ ] Test in all major browsers

## Future Enhancements

### Potential Additions
1. Form validation for reservation
2. Backend integration for bookings
3. CMS for menu items
4. Multi-language support
5. Dark/light mode toggle
6. Advanced filtering for menu
7. Customer reviews section
8. Gallery with lightbox
9. Blog section
10. Online ordering system

### Performance Improvements
1. Image lazy loading optimization
2. Code splitting for routes
3. Service worker for offline support
4. CDN for static assets
5. Database caching

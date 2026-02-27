# 🚀 Complete Setup Guide

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

This installs all required packages:
- **next@16.1.6** - React framework
- **react@19.2.3** & **react-dom@19.2.3** - React library
- **gsap@^3.14.2** - Animation library
- **@studio-freight/lenis@^1.0.42** - Smooth scroll
- **tailwindcss@^4** - CSS framework
- **typescript@^5** - Type safety

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production

```bash
npm run build
npm start
```

---

## 📂 Project Architecture

### File Structure

```
/
├── app/
│   ├── layout.tsx          # Root layout with Lenis integration
│   ├── page.tsx            # Main page composition
│   └── globals.css         # Global styles
│
├── components/
│   ├── Navbar.tsx          # Navigation with scroll effects
│   ├── Hero.tsx            # Hero with parallax
│   ├── Story.tsx           # About with clip-path reveal
│   ├── Menu.tsx            # Menu with pinned scroll
│   ├── Events.tsx          # Events with split animation
│   ├── Ingredients.tsx     # Ingredients with stagger
│   ├── Reservation.tsx     # Reservation with parallax
│   └── Footer.tsx          # Footer
│
├── lib/
│   ├── animations.ts       # GSAP animation hooks
│   ├── useLenis.ts         # Lenis smooth scroll
│   └── gsap.ts             # GSAP registration
│
└── public/                 # Static assets
```

---

## 🎬 Animation System Explained

### 1. GSAP Registration (`lib/gsap.ts`)

```typescript
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register plugins on client side only
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}
```

**Purpose**: Registers GSAP plugins safely on the client side.

### 2. Lenis Smooth Scroll (`lib/useLenis.ts`)

```typescript
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
});

// Integrate with GSAP
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
```

**Purpose**: 
- Creates buttery-smooth scrolling
- Syncs with GSAP ScrollTrigger
- Uses requestAnimationFrame for performance

### 3. Animation Hooks (`lib/animations.ts`)

Each section has a dedicated hook:

```typescript
export const useHeroAnimations = (
  heroRef,
  bgRef,
  imageRef,
  contentRef,
  floatingRefs
) => {
  useEffect(() => {
    const ctx = gsap.context(() => {
      // All animations here
    }, heroRef);
    
    return () => ctx.revert(); // Cleanup
  }, [refs]);
};
```

**Benefits**:
- Separation of concerns
- Automatic cleanup
- Reusable logic
- Type-safe refs

---

## 🎨 Animation Effects Breakdown

### Hero Section

**Effects**:
1. **Parallax Background**: Moves slower than scroll
2. **Image Scale + Rotate**: Grows and rotates on scroll
3. **Content Fade**: Fades out as you scroll down
4. **Floating Ingredients**: Independent parallax movement
5. **Entrance Animation**: Staggered fade-in on load

**Code**:
```typescript
gsap.to(bgRef.current, {
  y: 150,
  ease: 'none',
  scrollTrigger: {
    trigger: heroRef.current,
    start: 'top top',
    end: 'bottom top',
    scrub: true, // Smooth scroll-driven animation
  },
});
```

### Story Section

**Effects**:
1. **Clip-Path Reveal**: Image reveals from left to right
2. **Card Slide**: Slides in from right
3. **Content Stagger**: Text elements fade in sequentially

**Code**:
```typescript
gsap.from(imageRef.current, {
  clipPath: 'inset(0 100% 0 0)', // Start fully clipped
  duration: 1.2,
  ease: 'power3.inOut',
  scrollTrigger: {
    trigger: sectionRef.current,
    start: 'top 70%',
    toggleActions: 'play none none none',
  },
});
```

### Menu Section (Pinned)

**Effects**:
1. **Section Pinning**: Stays fixed while scrolling
2. **Sequential Plates**: Animate in one by one
3. **Scale + Rotate**: Each plate scales and rotates
4. **Scrub Animation**: Tied to scroll position

**Code**:
```typescript
ScrollTrigger.create({
  trigger: sectionRef.current,
  start: 'top top',
  end: '+=2000', // Pin for 2000px of scroll
  pin: true,
  anticipatePin: 1,
});
```

### Events Section

**Effects**:
1. **Split Animation**: Image and card move in opposite directions
2. **Synchronized Timing**: Both elements animate together

### Ingredients Section

**Effects**:
1. **Steak Zoom**: Central image zooms in
2. **Stagger Fade**: Ingredients fade in with delay
3. **Parallax Movement**: Each ingredient moves at different speeds

### Reservation Section

**Effects**:
1. **Background Parallax**: Background moves slower
2. **Card Scale**: Card scales up on entry
3. **Form Stagger**: Form elements appear sequentially

---

## 🎯 Key Concepts

### ScrollTrigger Parameters

```typescript
scrollTrigger: {
  trigger: element,        // Element to watch
  start: 'top 70%',       // When to start (trigger at viewport)
  end: 'bottom top',      // When to end
  scrub: true,            // Smooth scroll-driven (or number for lag)
  pin: true,              // Pin element during scroll
  toggleActions: 'play none none none', // onEnter onLeave onEnterBack onLeaveBack
}
```

### GSAP Context

```typescript
const ctx = gsap.context(() => {
  // All animations
}, scope);

return () => ctx.revert(); // Cleanup
```

**Benefits**:
- Automatic cleanup
- Scoped animations
- Memory leak prevention

### Refs in React + GSAP

```typescript
const elementRef = useRef<HTMLDivElement>(null);

// In JSX
<div ref={elementRef}>Content</div>

// In animation hook
gsap.to(elementRef.current, { ... });
```

---

## 🔧 Customization Guide

### Change Animation Duration

In `lib/animations.ts`:

```typescript
gsap.from(element, {
  opacity: 0,
  duration: 1.5, // Change this
  ease: 'power3.out',
});
```

### Change Scroll Trigger Points

```typescript
scrollTrigger: {
  start: 'top 80%',  // Start when top of element hits 80% of viewport
  end: 'bottom 20%', // End when bottom hits 20% of viewport
}
```

### Change Easing

Available easings:
- `'none'` - Linear
- `'power1.out'` - Gentle
- `'power2.out'` - Medium
- `'power3.out'` - Strong
- `'power4.out'` - Very strong
- `'back.out(1.7)'` - Overshoot
- `'elastic.out(1, 0.3)'` - Bounce

### Change Lenis Settings

In `lib/useLenis.ts`:

```typescript
const lenis = new Lenis({
  duration: 1.5,        // Scroll duration (higher = slower)
  easing: (t) => t,     // Easing function
  smoothWheel: true,    // Smooth wheel scrolling
  wheelMultiplier: 1.2, // Scroll speed multiplier
});
```

### Add New Animation

1. **Create hook in `lib/animations.ts`**:

```typescript
export const useMyAnimation = (ref: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    if (!ref.current) return;
    
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%',
        },
      });
    }, ref);
    
    return () => ctx.revert();
  }, [ref]);
};
```

2. **Use in component**:

```typescript
const MyComponent = () => {
  const ref = useRef<HTMLElement>(null);
  useMyAnimation(ref);
  
  return <section ref={ref}>Content</section>;
};
```

---

## 🐛 Troubleshooting

### Animations Not Working

1. **Check GSAP is registered**:
```typescript
// In lib/gsap.ts
gsap.registerPlugin(ScrollTrigger);
```

2. **Check refs are attached**:
```typescript
<div ref={myRef}> // Must have ref
```

3. **Check element exists**:
```typescript
if (!ref.current) return; // Always check
```

### Scroll Not Smooth

1. **Check Lenis is initialized** in `app/layout.tsx`
2. **Remove CSS scroll-behavior**: Don't use `scroll-behavior: smooth` in CSS
3. **Check browser compatibility**: Lenis works best in modern browsers

### Performance Issues

1. **Use `will-change` sparingly**:
```css
.animated-element {
  will-change: transform, opacity;
}
```

2. **Limit ScrollTriggers**: Too many can cause lag
3. **Use `scrub: true`**: Smoother than `scrub: 1`
4. **Optimize images**: Use Next.js Image component

### TypeScript Errors

1. **Ref types**:
```typescript
const ref = useRef<HTMLDivElement | null>(null);
```

2. **Check null**:
```typescript
if (ref.current) {
  gsap.to(ref.current, { ... });
}
```

---

## 📱 Responsive Considerations

### Mobile Optimizations

1. **Disable smooth scroll on mobile** (optional):
```typescript
const lenis = new Lenis({
  smoothTouch: false, // Disable on touch devices
});
```

2. **Adjust animation durations**:
```typescript
const duration = window.innerWidth < 768 ? 0.5 : 1;
```

3. **Simplify animations**:
```typescript
if (window.innerWidth < 768) {
  // Simpler animation
} else {
  // Complex animation
}
```

---

## 🚀 Performance Tips

1. **Use `transform` and `opacity`**: GPU-accelerated
2. **Avoid `width`, `height`, `top`, `left`**: Cause reflow
3. **Use `will-change` carefully**: Only on animating elements
4. **Cleanup ScrollTriggers**: Always use `ctx.revert()`
5. **Optimize images**: Use WebP format, proper sizes
6. **Lazy load images**: Use Next.js Image `loading="lazy"`

---

## 📚 Resources

- [GSAP Documentation](https://greensock.com/docs/)
- [ScrollTrigger Docs](https://greensock.com/docs/v3/Plugins/ScrollTrigger)
- [Lenis GitHub](https://github.com/studio-freight/lenis)
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

## 🎓 Learning Path

1. **Understand GSAP basics**: `gsap.to()`, `gsap.from()`, `gsap.fromTo()`
2. **Learn ScrollTrigger**: `start`, `end`, `scrub`, `pin`
3. **Master timelines**: `gsap.timeline()` for sequences
4. **Explore easings**: Different easing functions
5. **Practice cleanup**: `gsap.context()` and `revert()`

---

Built with ❤️ using Next.js, GSAP, and Lenis

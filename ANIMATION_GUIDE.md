# Animation Guide - GSAP ScrollTrigger Effects

## Overview

This guide details all the cinematic scroll animations implemented in the steakhouse website using GSAP ScrollTrigger and Lenis smooth scrolling.

## Global Setup

### Lenis Smooth Scroll

Configured in `lib/useLenis.ts`:

```typescript
const lenis = new Lenis({
  duration: 1.2,                    // Scroll duration
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical',
  gestureOrientation: 'vertical',
  smoothWheel: true,
  wheelMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
});
```

### GSAP Integration

```typescript
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
```

## Section-by-Section Animations

### 1. Hero Section

**File**: `components/Hero.tsx`  
**Hook**: `useHeroAnimations()`

#### Effects:

**A. Parallax Background**
```typescript
gsap.to('.hero-bg', {
  scrollTrigger: {
    trigger: containerRef.current,
    start: 'top top',
    end: 'bottom top',
    scrub: true,
  },
  y: 200,
  scale: 1.1,
  ease: 'none',
});
```
- Background moves slower than scroll
- Creates depth perception
- Scale adds zoom effect

**B. Content Fade Out**
```typescript
gsap.to('.hero-content', {
  scrollTrigger: {
    trigger: containerRef.current,
    start: 'top top',
    end: 'bottom top',
    scrub: true,
  },
  y: 100,
  opacity: 0,
  ease: 'none',
});
```
- Text fades and moves down
- Synchronized with scroll position

**C. Image Scale & Rotate**
```typescript
gsap.to('.hero-image', {
  scrollTrigger: {
    trigger: containerRef.current,
    start: 'top top',
    end: 'bottom top',
    scrub: true,
  },
  scale: 1.15,
  rotate: 3,
  ease: 'none',
});
```
- Steak image grows and rotates
- Adds dynamic movement

**D. Floating Ingredients**
```typescript
gsap.to('.floating-ingredient', {
  scrollTrigger: {
    trigger: containerRef.current,
    start: 'top top',
    end: 'bottom top',
    scrub: true,
  },
  y: -150,
  rotate: 15,
  ease: 'none',
});
```
- Ingredient icons float upward
- Different speeds create parallax layers

### 2. Story Section

**File**: `components/Story.tsx`  
**Hook**: `useStoryAnimations()`

#### Effects:

**A. Section Fade In**
```typescript
gsap.from('.story-section', {
  scrollTrigger: {
    trigger: '.story-section',
    start: 'top 80%',
    end: 'top 20%',
    scrub: 1,
  },
  opacity: 0,
  y: 100,
});
```
- Entire section fades in from bottom
- Triggers when 80% from top

**B. Image Clip-Path Reveal**
```typescript
gsap.from('.story-image', {
  scrollTrigger: {
    trigger: '.story-image',
    start: 'top 80%',
    end: 'top 30%',
    scrub: 1,
  },
  clipPath: 'inset(0 100% 0 0)',
  ease: 'power2.out',
});
```
- Image reveals from left to right
- Uses clip-path for smooth reveal
- Creates cinematic wipe effect

**C. Card Slide In**
```typescript
gsap.from('.story-card', {
  scrollTrigger: {
    trigger: '.story-card',
    start: 'top 80%',
    end: 'top 30%',
    scrub: 1,
  },
  x: 100,
  opacity: 0,
});
```
- Card slides in from right
- Opacity increases simultaneously

### 3. Menu Section

**File**: `components/Menu.tsx`  
**Hook**: `useMenuAnimations()`

#### Effects:

**A. Section Pinning**
```typescript
ScrollTrigger.create({
  trigger: '.menu-section',
  start: 'top top',
  end: '+=2000',
  pin: true,
  scrub: 1,
});
```
- Section stays fixed while scrolling
- Creates showcase effect
- 2000px scroll distance

**B. Sequential Plate Animation**
```typescript
const plates = gsap.utils.toArray('.menu-plate');
plates.forEach((plate, index) => {
  gsap.from(plate, {
    scrollTrigger: {
      trigger: '.menu-section',
      start: 'top top',
      end: '+=2000',
      scrub: 1,
    },
    scale: 0.8,
    rotate: index % 2 === 0 ? -15 : 15,
    opacity: 0,
    y: 100,
    delay: index * 0.2,
  });
});
```
- Each plate animates in sequence
- Alternating rotation direction
- Staggered delay creates flow

**C. Title Mask Reveal**
```typescript
gsap.from('.menu-title', {
  scrollTrigger: {
    trigger: '.menu-section',
    start: 'top 80%',
    end: 'top 30%',
    scrub: 1,
  },
  clipPath: 'inset(0 100% 0 0)',
  opacity: 0,
});
```
- Title reveals with mask animation
- Similar to story image reveal

### 4. Events Section

**File**: `components/Events.tsx`  
**Hook**: `useEventsAnimations()`

#### Effects:

**A. Split Layout Animation**
```typescript
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: '.events-section',
    start: 'top 80%',
    end: 'top 20%',
    scrub: 1,
  },
});

tl.from('.events-image', {
  x: -100,
  opacity: 0.5,
}).from('.events-card', {
  x: 100,
  opacity: 0.5,
}, 0);
```
- Image and card move from opposite sides
- Timeline ensures synchronization
- Both start at same time (`, 0`)

### 5. Ingredients Section

**File**: `components/Ingredients.tsx`  
**Hook**: `useIngredientsAnimations()`

#### Effects:

**A. Steak Image Zoom**
```typescript
gsap.from('.ingredients-steak', {
  scrollTrigger: {
    trigger: '.ingredients-steak',
    start: 'top 80%',
    end: 'top 30%',
    scrub: 1,
  },
  scale: 0.8,
  opacity: 0,
});
```
- Central steak image scales up
- Draws attention to quality

**B. Staggered Ingredient Cards**
```typescript
const ingredients = gsap.utils.toArray('.ingredient-item');
ingredients.forEach((item, index) => {
  gsap.from(item, {
    scrollTrigger: {
      trigger: item,
      start: 'top 90%',
      end: 'top 50%',
      scrub: 1,
    },
    y: 50 + index * 10,
    opacity: 0,
    stagger: 0.1,
  });
});
```
- Each ingredient fades in individually
- Increasing Y offset creates wave effect
- Parallax vertical movement

### 6. Reservation Section

**File**: `components/Reservation.tsx`  
**Hook**: `useReservationAnimations()`

#### Effects:

**A. Background Parallax**
```typescript
gsap.to('.reservation-bg', {
  scrollTrigger: {
    trigger: '.reservation-section',
    start: 'top bottom',
    end: 'bottom top',
    scrub: true,
  },
  y: 150,
  ease: 'none',
});
```
- Background moves slower than content
- Creates depth and luxury feel

**B. Card Scale In**
```typescript
gsap.from('.reservation-card', {
  scrollTrigger: {
    trigger: '.reservation-card',
    start: 'top 80%',
    end: 'top 40%',
    scrub: 1,
  },
  scale: 0.9,
  opacity: 0,
});
```
- Booking card grows into view
- Smooth scale transition

**C. Button Glow**
```typescript
gsap.from('.reservation-button', {
  scrollTrigger: {
    trigger: '.reservation-button',
    start: 'top 90%',
    end: 'top 60%',
    scrub: 1,
  },
  scale: 0.8,
  opacity: 0,
});
```
- Button appears with scale effect
- Combined with CSS hover glow

### 7. Navbar Scroll Effect

**File**: `components/Navbar.tsx`  
**Hook**: `useNavbarScroll()`

#### Effect:

```typescript
ScrollTrigger.create({
  start: 'top -80',
  end: 99999,
  toggleClass: { 
    className: 'nav-scrolled', 
    targets: navRef.current 
  },
});
```
- Adds class when scrolled past 80px
- CSS handles background blur and color
- Smooth transition via CSS

## ScrollTrigger Configuration

### Common Properties

```typescript
scrollTrigger: {
  trigger: '.element',      // Element that triggers animation
  start: 'top 80%',        // When top of trigger hits 80% of viewport
  end: 'top 30%',          // When top of trigger hits 30% of viewport
  scrub: true,             // Smooth scroll-driven animation
  scrub: 1,                // Smooth with 1 second lag
  pin: true,               // Pin element during scroll
  markers: false,          // Debug markers (set true for development)
}
```

### Start/End Values

- `'top top'` - Top of trigger at top of viewport
- `'top 80%'` - Top of trigger at 80% down viewport
- `'bottom top'` - Bottom of trigger at top of viewport
- `'+=2000'` - 2000px after start position

### Scrub Values

- `scrub: true` - Instant sync with scroll
- `scrub: 1` - 1 second smooth lag
- `scrub: 0.5` - 0.5 second smooth lag

## Performance Tips

### 1. Use Transform Properties
✅ Good: `x`, `y`, `scale`, `rotate`  
❌ Avoid: `top`, `left`, `width`, `height`

### 2. GPU Acceleration
```typescript
force3D: true,
will-change: 'transform',
```

### 3. Cleanup
```typescript
useEffect(() => {
  const ctx = gsap.context(() => {
    // Animations
  }, ref);

  return () => ctx.revert(); // Cleanup
}, [ref]);
```

### 4. Avoid Layout Shift
- Use `transform` instead of position changes
- Set explicit dimensions on animated elements
- Use `will-change` sparingly

## Debugging

### Enable Markers
```typescript
scrollTrigger: {
  markers: true, // Shows start/end positions
}
```

### Console Logging
```typescript
scrollTrigger: {
  onEnter: () => console.log('Entered'),
  onLeave: () => console.log('Left'),
  onUpdate: (self) => console.log(self.progress),
}
```

### ScrollTrigger Methods
```typescript
ScrollTrigger.getAll(); // Get all instances
ScrollTrigger.refresh(); // Recalculate positions
ScrollTrigger.update(); // Update immediately
```

## Advanced Techniques

### Timeline Sequencing
```typescript
const tl = gsap.timeline({
  scrollTrigger: { /* config */ }
});

tl.from('.element1', { opacity: 0 })
  .from('.element2', { x: 100 }, '-=0.5') // Overlap by 0.5s
  .from('.element3', { scale: 0 });
```

### Conditional Animations
```typescript
if (window.innerWidth > 768) {
  gsap.from('.element', { /* desktop animation */ });
} else {
  gsap.from('.element', { /* mobile animation */ });
}
```

### Dynamic Values
```typescript
gsap.to('.element', {
  x: () => window.innerWidth * 0.5, // 50% of viewport width
});
```

## Common Issues & Solutions

### Issue: Animations not triggering
**Solution**: Ensure ScrollTrigger.refresh() after content loads

### Issue: Jumpy animations
**Solution**: Use `scrub: 1` instead of `scrub: true`

### Issue: Memory leaks
**Solution**: Always cleanup with `ctx.revert()`

### Issue: Wrong trigger points
**Solution**: Enable markers and adjust start/end values

## Resources

- [GSAP Documentation](https://greensock.com/docs/)
- [ScrollTrigger Docs](https://greensock.com/docs/v3/Plugins/ScrollTrigger)
- [Lenis Documentation](https://github.com/studio-freight/lenis)

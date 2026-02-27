# 🎬 Animation Reference Guide

Quick reference for all GSAP animations used in this project.

---

## 📋 Table of Contents

1. [Basic GSAP Methods](#basic-gsap-methods)
2. [ScrollTrigger Properties](#scrolltrigger-properties)
3. [Easing Functions](#easing-functions)
4. [Common Patterns](#common-patterns)
5. [Section-Specific Animations](#section-specific-animations)

---

## Basic GSAP Methods

### gsap.to()
Animate FROM current state TO specified values.

```typescript
gsap.to(element, {
  x: 100,           // Move 100px right
  y: 50,            // Move 50px down
  opacity: 0.5,     // Fade to 50%
  scale: 1.2,       // Scale to 120%
  rotation: 45,     // Rotate 45 degrees
  duration: 1,      // Animation duration in seconds
  ease: 'power3.out', // Easing function
  delay: 0.5,       // Delay before starting
});
```

### gsap.from()
Animate FROM specified values TO current state.

```typescript
gsap.from(element, {
  opacity: 0,       // Start invisible
  y: 50,            // Start 50px down
  duration: 1,
});
```

### gsap.fromTo()
Animate FROM specified values TO other specified values.

```typescript
gsap.fromTo(element,
  { opacity: 0, x: -100 },  // From
  { opacity: 1, x: 0 }      // To
);
```

### gsap.timeline()
Create sequence of animations.

```typescript
const tl = gsap.timeline();
tl.from('.title', { opacity: 0, y: 50 })
  .from('.subtitle', { opacity: 0, y: 30 }, '-=0.5') // Overlap by 0.5s
  .from('.button', { opacity: 0, scale: 0 });
```

---

## ScrollTrigger Properties

### Basic Setup

```typescript
scrollTrigger: {
  trigger: element,           // Element to watch
  start: 'top center',        // When animation starts
  end: 'bottom top',          // When animation ends
  scrub: true,                // Tie animation to scroll
  pin: true,                  // Pin element during scroll
  markers: true,              // Show debug markers (dev only)
  toggleActions: 'play none none reverse',
}
```

### Start/End Values

Format: `"[trigger position] [viewport position]"`

**Trigger positions**: `top`, `center`, `bottom`, or pixel/percentage offset
**Viewport positions**: `top`, `center`, `bottom`, or pixel/percentage offset

Examples:
```typescript
start: 'top top'        // Trigger top hits viewport top
start: 'top center'     // Trigger top hits viewport center
start: 'top 80%'        // Trigger top hits 80% down viewport
start: 'top+=100 center' // 100px below trigger top hits center
```

### Scrub Values

```typescript
scrub: true             // Smooth, immediate
scrub: 1                // 1 second lag
scrub: 0.5              // 0.5 second lag
```

### Toggle Actions

Format: `"onEnter onLeave onEnterBack onLeaveBack"`

Values: `play`, `pause`, `resume`, `reset`, `restart`, `complete`, `reverse`, `none`

```typescript
toggleActions: 'play none none none'      // Play once
toggleActions: 'play reverse play reverse' // Play forward/backward
toggleActions: 'play pause resume reset'   // Complex control
```

### Pin Options

```typescript
pin: true,              // Pin the trigger element
pin: '.other-element',  // Pin different element
pinSpacing: false,      // Don't add spacing
anticipatePin: 1,       // Smooth pinning
```

---

## Easing Functions

### Power Easings (Most Common)

```typescript
'none'           // Linear
'power1.out'     // Gentle ease out
'power2.out'     // Medium ease out
'power3.out'     // Strong ease out (default)
'power4.out'     // Very strong ease out

'power1.in'      // Gentle ease in
'power2.in'      // Medium ease in
'power3.in'      // Strong ease in

'power1.inOut'   // Gentle ease in and out
'power2.inOut'   // Medium ease in and out
'power3.inOut'   // Strong ease in and out
```

### Special Easings

```typescript
'back.out(1.7)'         // Overshoot effect
'elastic.out(1, 0.3)'   // Bounce effect
'bounce.out'            // Bouncing effect
'circ.out'              // Circular easing
'expo.out'              // Exponential easing
```

### Custom Easing

```typescript
ease: (t) => t * t      // Custom function
```

---

## Common Patterns

### Fade In

```typescript
gsap.from(element, {
  opacity: 0,
  duration: 1,
  ease: 'power3.out',
});
```

### Slide Up

```typescript
gsap.from(element, {
  opacity: 0,
  y: 60,
  duration: 1,
  ease: 'power3.out',
});
```

### Scale In

```typescript
gsap.from(element, {
  opacity: 0,
  scale: 0.8,
  duration: 1,
  ease: 'back.out(1.7)',
});
```

### Stagger Animation

```typescript
gsap.from('.items', {
  opacity: 0,
  y: 50,
  duration: 0.8,
  stagger: 0.15,        // 0.15s delay between each
  ease: 'power3.out',
});
```

### Parallax Effect

```typescript
gsap.to(element, {
  y: 100,
  ease: 'none',
  scrollTrigger: {
    trigger: container,
    start: 'top bottom',
    end: 'bottom top',
    scrub: true,
  },
});
```

### Clip Path Reveal

```typescript
gsap.from(element, {
  clipPath: 'inset(0 100% 0 0)',  // Start clipped
  duration: 1.2,
  ease: 'power3.inOut',
  scrollTrigger: {
    trigger: element,
    start: 'top 70%',
  },
});
```

### Pinned Section

```typescript
ScrollTrigger.create({
  trigger: section,
  start: 'top top',
  end: '+=2000',        // Pin for 2000px
  pin: true,
  anticipatePin: 1,
});
```

---

## Section-Specific Animations

### Hero Section

```typescript
// Parallax background
gsap.to(bgRef.current, {
  y: 150,
  ease: 'none',
  scrollTrigger: {
    trigger: heroRef.current,
    start: 'top top',
    end: 'bottom top',
    scrub: true,
  },
});

// Image scale + rotate
gsap.to(imageRef.current, {
  scale: 1.1,
  rotation: 2,
  ease: 'none',
  scrollTrigger: {
    trigger: heroRef.current,
    start: 'top top',
    end: 'bottom top',
    scrub: true,
  },
});

// Content fade out
gsap.to(contentRef.current, {
  opacity: 0,
  y: -50,
  ease: 'none',
  scrollTrigger: {
    trigger: heroRef.current,
    start: 'top top',
    end: 'center top',
    scrub: true,
  },
});

// Entrance timeline
const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
tl.from('.hero-title', { opacity: 0, y: 60, duration: 1, stagger: 0.2 })
  .from('.hero-text', { opacity: 0, y: 40, duration: 0.8 }, '-=0.6')
  .from('.hero-button', { opacity: 0, y: 30, duration: 0.8 }, '-=0.4');
```

### Story Section

```typescript
// Image clip-path reveal
gsap.from(imageRef.current, {
  clipPath: 'inset(0 100% 0 0)',
  duration: 1.2,
  ease: 'power3.inOut',
  scrollTrigger: {
    trigger: sectionRef.current,
    start: 'top 70%',
    toggleActions: 'play none none none',
  },
});

// Card slide in
gsap.from(cardRef.current, {
  x: 100,
  opacity: 0,
  duration: 1,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: sectionRef.current,
    start: 'top 70%',
    toggleActions: 'play none none none',
  },
});

// Content stagger
gsap.from(cardRef.current.querySelectorAll('.story-content > *'), {
  opacity: 0,
  y: 30,
  duration: 0.8,
  stagger: 0.15,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: cardRef.current,
    start: 'top 80%',
    toggleActions: 'play none none none',
  },
});
```

### Menu Section (Pinned)

```typescript
// Pin section
ScrollTrigger.create({
  trigger: sectionRef.current,
  start: 'top top',
  end: '+=2000',
  pin: true,
  anticipatePin: 1,
});

// Title animation
gsap.from('.menu-title', {
  opacity: 0,
  y: 50,
  duration: 1,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: sectionRef.current,
    start: 'top 80%',
    toggleActions: 'play none none none',
  },
});

// Plates sequential animation
platesRefs.forEach((ref, index) => {
  gsap.from(ref.current, {
    opacity: 0,
    scale: 0.8,
    rotation: index % 2 === 0 ? -5 : 5,
    y: 100,
    duration: 1,
    ease: 'back.out(1.2)',
    scrollTrigger: {
      trigger: sectionRef.current,
      start: `top+=${index * 200} top`,
      end: `top+=${index * 200 + 400} top`,
      scrub: 1,
    },
  });
});
```

### Events Section

```typescript
// Image from left
gsap.from(imageRef.current, {
  x: -100,
  opacity: 0,
  duration: 1.2,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: sectionRef.current,
    start: 'top 70%',
    toggleActions: 'play none none none',
  },
});

// Card from right
gsap.from(cardRef.current, {
  x: 100,
  opacity: 0,
  duration: 1.2,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: sectionRef.current,
    start: 'top 70%',
    toggleActions: 'play none none none',
  },
});
```

### Ingredients Section

```typescript
// Steak zoom in
gsap.from(steakRef.current, {
  scale: 1.3,
  opacity: 0,
  duration: 1.5,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: sectionRef.current,
    start: 'top 70%',
    toggleActions: 'play none none none',
  },
});

// Ingredients stagger + parallax
ingredientRefs.forEach((ref, index) => {
  // Fade in
  gsap.from(ref.current, {
    opacity: 0,
    y: 80,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: ref.current,
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
  });

  // Parallax
  gsap.to(ref.current, {
    y: index % 2 === 0 ? -40 : 40,
    ease: 'none',
    scrollTrigger: {
      trigger: sectionRef.current,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  });
});
```

### Reservation Section

```typescript
// Background parallax
gsap.to(bgRef.current, {
  y: -100,
  ease: 'none',
  scrollTrigger: {
    trigger: sectionRef.current,
    start: 'top bottom',
    end: 'bottom top',
    scrub: true,
  },
});

// Card scale in
gsap.from(cardRef.current, {
  scale: 0.9,
  opacity: 0,
  y: 60,
  duration: 1.2,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: sectionRef.current,
    start: 'top 70%',
    toggleActions: 'play none none none',
  },
});

// Form elements stagger
gsap.from(cardRef.current.querySelectorAll('.form-element'), {
  opacity: 0,
  y: 30,
  duration: 0.8,
  stagger: 0.1,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: cardRef.current,
    start: 'top 80%',
    toggleActions: 'play none none none',
  },
});
```

---

## 🎯 Best Practices

### 1. Always Check Refs

```typescript
if (!ref.current) return;
```

### 2. Use GSAP Context

```typescript
const ctx = gsap.context(() => {
  // Animations
}, scope);

return () => ctx.revert();
```

### 3. GPU-Accelerated Properties

✅ Use: `transform`, `opacity`, `filter`
❌ Avoid: `width`, `height`, `top`, `left`, `margin`, `padding`

### 4. Cleanup ScrollTriggers

```typescript
return () => {
  ScrollTrigger.getAll().forEach(trigger => trigger.kill());
};
```

### 5. Use Appropriate Easing

- **Entrances**: `power3.out`, `back.out(1.7)`
- **Exits**: `power3.in`
- **Smooth scroll**: `none` (linear)
- **Bouncy**: `elastic.out(1, 0.3)`

### 6. Stagger for Multiple Elements

```typescript
gsap.from('.items', {
  opacity: 0,
  y: 50,
  stagger: 0.15,  // Better than animating individually
});
```

### 7. Scrub for Scroll-Driven

```typescript
scrollTrigger: {
  scrub: true,  // Smooth scroll-driven animation
}
```

---

## 🔍 Debugging

### Show Markers

```typescript
scrollTrigger: {
  markers: true,  // Shows start/end points
}
```

### Log ScrollTrigger Info

```typescript
ScrollTrigger.getAll().forEach(st => {
  console.log(st);
});
```

### Refresh ScrollTrigger

```typescript
ScrollTrigger.refresh();
```

---

## 📚 Resources

- [GSAP Cheat Sheet](https://greensock.com/cheatsheet/)
- [ScrollTrigger Demos](https://greensock.com/st-demos/)
- [Easing Visualizer](https://greensock.com/ease-visualizer/)

---

Built with ❤️ using GSAP

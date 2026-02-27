# Setup Instructions - Ultra-Premium Steakhouse

## 🎯 Complete Implementation

This is a fully rebuilt ultra-premium steakhouse website with advanced features:
- Scroll-triggered parallax effects
- Glass morphism elements
- Mask reveal animations
- Optimized performance
- Production-ready architecture

---

## 📋 Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Basic understanding of Next.js and React

---

## 🚀 Quick Start

### 1. Install Dependencies

Dependencies are already installed. If you need to reinstall:

```bash
npm install
```

**Installed Packages:**
- next: 16.1.6
- react: 19.2.3
- react-dom: 19.2.3
- framer-motion: 11.x
- tailwindcss: 4.x
- typescript: 5.x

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

## 📁 File Structure Overview

```
/app
  ├── layout.tsx          # Root layout with fonts
  ├── page.tsx            # Main page
  └── globals.css         # Global styles

/components
  ├── Navbar.tsx          # 120 lines - Sticky navbar
  ├── Hero.tsx            # 130 lines - Parallax hero
  ├── Story.tsx           # 80 lines - Glass card
  ├── Menu.tsx            # 150 lines - Floating menu
  ├── Events.tsx          # 100 lines - Events section
  ├── Ingredients.tsx     # 120 lines - Parallax grid
  ├── Reservation.tsx     # 90 lines - Parallax booking
  └── Footer.tsx          # 60 lines - Footer

/lib
  ├── animations.ts       # 80 lines - Animation variants
  └── useScrollParallax.ts # 50 lines - Parallax hooks

tailwind.config.ts        # Tailwind configuration
next.config.ts            # Next.js configuration
```

---

## 🎨 Design System

### Colors
```css
Primary Background: #0F0F0F
Section Background: #111111
Cream Card: #F4F1EC
Gold Accent: #C6A46C
Muted Text: #B8B8B8
Glass Overlay: rgba(255,255,255,0.08)
```

### Typography
- **Playfair Display** - Headings (serif)
- **Great Vibes** - Script decorative
- **Montserrat** - Body text

### Spacing
- Section padding: `py-24 lg:py-32` (96px - 128px)
- Container max-width: `1200px`
- Large whitespace throughout

### Easing
```typescript
[0.22, 1, 0.36, 1] // Smooth cubic-bezier
```

---

## 🔧 Configuration Files

### tailwind.config.ts
```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['var(--font-playfair)', 'serif'],
        montserrat: ['var(--font-montserrat)', 'sans-serif'],
        greatVibes: ['var(--font-great-vibes)', 'cursive'],
      },
      colors: {
        background: {
          primary: '#0F0F0F',
          section: '#111111',
        },
        cream: '#F4F1EC',
        gold: '#C6A46C',
        muted: '#B8B8B8',
      },
    },
  },
  plugins: [],
};

export default config;
```

### next.config.ts
```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
```

---

## 🎬 Animation System

### Available Variants

1. **fadeUp** - Fade in with upward movement
2. **staggerContainer** - Container for staggered children
3. **scaleIn** - Scale from 0.85 to 1
4. **maskReveal** - Clip-path reveal effect
5. **slideInLeft** - Slide from left
6. **slideInRight** - Slide from right
7. **fadeIn** - Simple opacity fade

### Usage Example

```tsx
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { fadeUp, staggerContainer } from '@/lib/animations';

const Component = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      variants={staggerContainer}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <motion.h1 variants={fadeUp}>
        Heading
      </motion.h1>
      <motion.p variants={fadeUp}>
        Paragraph
      </motion.p>
    </motion.div>
  );
};
```

---

## 🌊 Parallax System

### useScrollParallax Hook

```tsx
import { useScrollParallax } from '@/lib/useScrollParallax';

const Component = () => {
  const y = useScrollParallax({ speed: 0.5, offset: 0 });

  return (
    <motion.div style={{ y }}>
      Content moves with parallax
    </motion.div>
  );
};
```

### useTransform for Custom Parallax

```tsx
import { useScroll, useTransform } from 'framer-motion';

const Component = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <motion.div style={{ y, opacity }}>
      Content
    </motion.div>
  );
};
```

---

## 🪟 Glass Morphism

### Basic Glass Card

```tsx
<div className="backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl rounded-2xl p-10">
  Content
</div>
```

### Interactive Glass Card

```tsx
<div className="backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl rounded-2xl p-10 hover:bg-white/8 hover:border-white/20 transition-all duration-500">
  Content
</div>
```

### Glass Button

```tsx
<button className="backdrop-blur-xl bg-white/5 border border-white/20 rounded-full px-10 py-4 hover:shadow-[0_0_30px_rgba(198,164,108,0.3)] transition-all duration-300">
  Button Text
</button>
```

---

## 📱 Responsive Breakpoints

```css
sm: 640px   /* Small devices */
md: 768px   /* Medium devices */
lg: 1024px  /* Large devices */
xl: 1280px  /* Extra large devices */
2xl: 1536px /* 2X Extra large devices */
```

### Usage

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
  {/* Responsive grid */}
</div>
```

---

## 🖼️ Image Optimization

### Using next/image

```tsx
import Image from 'next/image';

<Image
  src="https://images.unsplash.com/photo-..."
  alt="Descriptive alt text"
  fill
  className="object-cover"
  priority // Only for above-fold images
/>
```

### Image Configuration

Already configured in `next.config.ts`:
```typescript
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'images.unsplash.com',
      pathname: '/**',
    },
  ],
}
```

---

## ⚡ Performance Tips

### 1. Use Passive Scroll Listeners
```tsx
window.addEventListener('scroll', handleScroll, { passive: true });
```

### 2. Animate Only Once
```tsx
const isInView = useInView(ref, { once: true, margin: '-100px' });
```

### 3. Use GPU-Accelerated Properties
```tsx
// Good: transform, opacity
<motion.div style={{ y, opacity }} />

// Avoid: top, left, width, height
```

### 4. Optimize Images
```tsx
// Use priority only for hero image
<Image priority />

// Let others lazy load
<Image />
```

### 5. Preload Fonts
```tsx
const font = Font({
  display: 'swap',
  preload: true,
});
```

---

## 🐛 Troubleshooting

### Build Errors

**Error:** "Cannot apply unknown utility class"
**Solution:** Check `globals.css` for invalid Tailwind classes

**Error:** "Module not found"
**Solution:** Run `npm install` to install dependencies

### Images Not Loading

**Error:** Images from Unsplash not loading
**Solution:** Check `next.config.ts` has correct domain configuration

### Animations Not Working

**Error:** Animations not triggering
**Solution:** Check `useInView` hook is properly configured with ref

### Performance Issues

**Issue:** Slow scrolling
**Solution:** Ensure scroll listeners use `{ passive: true }`

---

## 📊 Testing

### Development Testing
```bash
npm run dev
# Test all features in browser
```

### Production Testing
```bash
npm run build
npm start
# Test production build
```

### Linting
```bash
npm run lint
# Check for code issues
```

---

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Other Platforms

1. Build the project:
```bash
npm run build
```

2. Start the server:
```bash
npm start
```

3. Deploy the `.next` folder

---

## 📚 Documentation

- **[ADVANCED_FEATURES_GUIDE.md](ADVANCED_FEATURES_GUIDE.md)** - Detailed feature documentation
- **[README.md](README.md)** - Project overview
- **[SETUP_INSTRUCTIONS.md](SETUP_INSTRUCTIONS.md)** - This file

---

## ✅ Checklist

Before deployment, verify:

- [ ] All images loading correctly
- [ ] Animations working smoothly
- [ ] Parallax effects functioning
- [ ] Glass morphism visible
- [ ] Mobile responsive
- [ ] Navbar sticky and blurring
- [ ] All links working
- [ ] Build completes successfully
- [ ] No console errors
- [ ] Performance is smooth

---

## 🎉 You're Ready!

The website is fully functional with all advanced features:
- ✅ Parallax effects
- ✅ Glass morphism
- ✅ Smooth animations
- ✅ Optimized performance
- ✅ Production ready

Run `npm run dev` and enjoy your ultra-premium steakhouse website!

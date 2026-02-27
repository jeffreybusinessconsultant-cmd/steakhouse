# Quick Start Guide

## Installation & Setup (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## Project Overview

### What You Get
- ✅ Cinematic luxury steakhouse website
- ✅ GSAP ScrollTrigger animations
- ✅ Lenis smooth scrolling
- ✅ Fully responsive design
- ✅ Production-ready code
- ✅ Clean architecture

### Tech Stack
- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS 4
- GSAP 3.12+ with ScrollTrigger
- Lenis smooth scroll

## File Structure

```
/
├── app/
│   ├── layout.tsx          # Lenis & GSAP setup
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles
├── components/
│   ├── Navbar.tsx          # Navigation
│   ├── Hero.tsx            # Hero section
│   ├── Story.tsx           # About section
│   ├── Menu.tsx            # Menu section
│   ├── Events.tsx          # Events section
│   ├── Ingredients.tsx     # Ingredients section
│   ├── Reservation.tsx     # Booking section
│   └── Footer.tsx          # Footer
└── lib/
    ├── gsap.ts             # GSAP registration
    ├── useLenis.ts         # Smooth scroll
    └── useScrollAnimations.ts  # All animations
```

## Key Features

### 1. Smooth Scrolling
Lenis provides buttery smooth scrolling experience integrated with GSAP.

### 2. Scroll Animations
Every section has custom ScrollTrigger animations:
- Hero: Parallax effects
- Story: Clip-path reveal
- Menu: Section pinning
- Events: Split animation
- Ingredients: Stagger effects
- Reservation: Parallax background

### 3. Responsive Design
Mobile-first approach with breakpoints:
- sm: 640px
- md: 768px
- lg: 1024px
- xl: 1280px

### 4. Clean Architecture
- UI components in `/components`
- Animation logic in `/lib`
- No inline animations in JSX
- Proper cleanup on unmount

## Customization

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  background: {
    primary: '#0F0F0F',    // Change this
    section: '#111111',    // Change this
  },
  cream: '#F4F1EC',        // Change this
  gold: '#C6A46C',         // Change this
  muted: '#B8B8B8',        // Change this
}
```

### Change Fonts
Edit `app/layout.tsx`:
```typescript
const playfair = Playfair_Display({ /* config */ });
const montserrat = Montserrat({ /* config */ });
const greatVibes = Great_Vibes({ /* config */ });
```

### Modify Animations
Edit `lib/useScrollAnimations.ts`:
```typescript
export const useHeroAnimations = (ref) => {
  // Modify animation values here
  gsap.to('.hero-bg', {
    y: 200,  // Change parallax distance
    scale: 1.1,  // Change scale amount
  });
};
```

### Update Content
Edit component files in `/components`:
- Text content
- Images (use Unsplash URLs or local images)
- Links and navigation

## Common Tasks

### Add New Section
1. Create component in `/components/NewSection.tsx`
2. Add animation hook in `/lib/useScrollAnimations.ts`
3. Import and use in `app/page.tsx`

### Change Images
Replace Unsplash URLs with your own:
```tsx
<Image
  src="your-image-url.jpg"
  alt="Description"
  fill
  className="object-cover"
/>
```

### Adjust Animation Speed
Change `scrub` value in ScrollTrigger:
```typescript
scrollTrigger: {
  scrub: 1,  // 1 second lag (slower)
  scrub: 0.5,  // 0.5 second lag (faster)
  scrub: true,  // Instant (fastest)
}
```

### Modify Scroll Duration
Edit `lib/useLenis.ts`:
```typescript
const lenis = new Lenis({
  duration: 1.2,  // Change this (higher = slower)
});
```

## Build for Production

### 1. Build
```bash
npm run build
```

### 2. Test Production Build
```bash
npm start
```

### 3. Deploy
Deploy to Vercel, Netlify, or your preferred platform.

## Troubleshooting

### Animations Not Working
```bash
# Reinstall GSAP
npm install gsap@^3.12.5
```

### Smooth Scroll Not Working
```bash
# Reinstall Lenis
npm install @studio-freight/lenis@^1.0.42
```

### Build Errors
```bash
# Clean and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### TypeScript Errors
```bash
# Check for errors
npm run lint
```

## Performance Tips

1. **Optimize Images**: Use next/image with proper sizes
2. **Lazy Load**: Animations trigger on viewport entry
3. **GPU Acceleration**: Using transform properties
4. **Cleanup**: All animations cleaned up on unmount

## Next Steps

1. ✅ Customize colors and fonts
2. ✅ Replace placeholder images
3. ✅ Update text content
4. ✅ Add your own sections
5. ✅ Test on mobile devices
6. ✅ Deploy to production

## Resources

- [Full Setup Guide](./SETUP_GUIDE.md)
- [Architecture Documentation](./ARCHITECTURE.md)
- [Animation Guide](./ANIMATION_GUIDE.md)
- [GSAP Docs](https://greensock.com/docs/)
- [Next.js Docs](https://nextjs.org/docs)

## Support

For issues or questions:
1. Check documentation files
2. Review GSAP documentation
3. Check browser console for errors
4. Verify all dependencies installed

---

Happy coding! 🚀

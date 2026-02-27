# Quick Reference Card

## 🚀 Commands

```bash
# Development
npm run dev          # Start dev server at localhost:3000

# Production
npm run build        # Build for production
npm start            # Start production server

# Linting
npm run lint         # Run ESLint
```

## 🎨 Design Tokens

### Colors
```css
#0F0F0F  /* Background Primary */
#111111  /* Section Background */
#F4F1EC  /* Cream Card */
#C6A46C  /* Gold Accent */
#FFFFFF  /* White Text */
#B8B8B8  /* Muted Text */
```

### Fonts
```css
font-playfair     /* Headings */
font-greatVibes   /* Script decorative */
font-montserrat   /* Body text */
```

### Spacing
```css
py-24 lg:py-32    /* Section padding */
max-w-[1400px]    /* Container width */
gap-12 lg:gap-20  /* Grid gaps */
```

## 📂 File Locations

```
Components:     /components/*.tsx
Animations:     /lib/animations.ts
Main Page:      /app/page.tsx
Layout:         /app/layout.tsx
Styles:         /app/globals.css
Config:         tailwind.config.ts
```

## 🎬 Animation Variants

```typescript
fadeUp           // Fade in + move up
staggerContainer // Stagger children
scaleIn          // Scale from 0.8 to 1
fadeIn           // Simple fade
slideInLeft      // Slide from left
slideInRight     // Slide from right
```

## 📱 Sections Order

1. Navbar (sticky)
2. Hero
3. Story
4. Menu
5. Events
6. Ingredients
7. Reservation
8. Footer

## 🔗 Navigation Links

```
#home         → Hero
#story        → Our Story
#menu         → Menu
#events       → Events
#reservation  → Reservation
#contact      → Footer
```

## ✅ Status

- ✅ Build: Successful
- ✅ TypeScript: No errors
- ✅ Responsive: All breakpoints
- ✅ Animations: Working
- ✅ Accessibility: Implemented
- ✅ Production: Ready

## 📊 Project Stats

- **Components**: 8
- **Animations**: 6 variants
- **Sections**: 8
- **Build Time**: ~5.4s
- **Bundle**: Optimized

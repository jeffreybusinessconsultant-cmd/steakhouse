# Premium Luxury Steakhouse Website

A premium luxury steakhouse restaurant website built with Next.js 14+, TypeScript, Tailwind CSS, and Framer Motion.

## Design System

### Colors
- Background Primary: `#0F0F0F`
- Section Background: `#111111`
- Cream Card: `#F4F1EC`
- Gold Accent: `#C6A46C`
- White Text: `#FFFFFF`
- Muted Text: `#B8B8B8`

### Typography
- Headings: Playfair Display (serif)
- Script decorative text: Great Vibes
- Body text: Montserrat

## Project Structure

```
/app
  layout.tsx          # Root layout with font configuration
  page.tsx            # Main page with all sections
  globals.css         # Global styles
/components
  Navbar.tsx          # Sticky navigation with mobile menu
  Hero.tsx            # Hero section with animated elements
  Story.tsx           # Our Story section
  Menu.tsx            # Menu showcase section
  Events.tsx          # Upcoming events section
  Ingredients.tsx     # Ingredients showcase
  Reservation.tsx     # Reservation call-to-action
  Footer.tsx          # Footer with contact info
/lib
  animations.ts       # Reusable Framer Motion variants
```

## Features

- Fully responsive design
- Smooth scroll animations with Framer Motion
- Accessible navigation with keyboard support
- Mobile-friendly hamburger menu
- Semantic HTML structure
- Clean, modular component architecture
- Production-ready code

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies (already done):
```bash
npm install
```

### Development

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Sections

1. **Navbar** - Sticky navigation with smooth scroll links
2. **Hero** - Premium headline with animated floating elements
3. **Our Story** - Brand story with elegant card design
4. **Menu** - Signature dishes showcase
5. **Events** - Upcoming events display
6. **Ingredients** - Quality ingredients showcase
7. **Reservation** - Call-to-action for table booking
8. **Footer** - Contact information and hours

## Accessibility

- Semantic HTML elements
- ARIA labels for interactive elements
- Keyboard navigation support
- Alt text for images
- Focus states for all interactive elements

## Performance

- Optimized with Next.js App Router
- Google Fonts with display swap
- Smooth animations with Framer Motion
- Responsive images

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Private project - All rights reserved

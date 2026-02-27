# 🥩 Premium Steakhouse Website

A cinematic luxury steakhouse restaurant website built with Next.js 14+, TypeScript, Tailwind CSS, GSAP, and Lenis smooth scrolling.

## ✨ Features

- **Cinematic Scroll Animations**: Advanced GSAP ScrollTrigger effects with parallax, pinning, and reveal animations
- **Smooth Scrolling**: Lenis integration for buttery-smooth scroll experience
- **Fully Responsive**: Mobile-first design that works beautifully on all devices
- **Performance Optimized**: Next.js Image optimization, GPU-accelerated animations
- **Accessible**: ARIA labels, semantic HTML, keyboard navigation
- **Clean Architecture**: Modular components with separated animation logic

## 🎨 Design System

### Colors
- **Primary Background**: `#0F0F0F`
- **Secondary Background**: `#111111`
- **Cream Accent**: `#F4F1EC`
- **Gold Accent**: `#C6A46C`
- **Muted Text**: `#B8B8B8`

### Typography
- **Headings**: Playfair Display
- **Script**: Great Vibes
- **Body**: Montserrat

## 📁 Project Structure

```
/
├── app/
│   ├── layout.tsx          # Root layout with font setup
│   ├── page.tsx            # Main page with all sections
│   └── globals.css         # Global styles and utilities
├── components/
│   ├── Navbar.tsx          # Fixed navigation with scroll effects
│   ├── Hero.tsx            # Hero section with parallax
│   ├── Story.tsx           # About section with clip-path reveal
│   ├── Menu.tsx            # Menu section with pinned scroll
│   ├── Events.tsx          # Events section with split animation
│   ├── Ingredients.tsx     # Ingredients with stagger effects
│   ├── Reservation.tsx     # Reservation with parallax background
│   └── Footer.tsx          # Footer with contact info
├── lib/
│   ├── animations.ts       # GSAP animation hooks
│   ├── useLenis.ts         # Lenis smooth scroll setup
│   └── gsap.ts             # GSAP registration
└── public/                 # Static assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone or navigate to the project directory**

2. **Install dependencies**

```bash
npm install
```

This will install:
- next@16.1.6
- react@19.2.3
- react-dom@19.2.3
- gsap@^3.14.2
- @studio-freight/lenis@^1.0.42
- tailwindcss@^4
- typescript@^5

3. **Run the development server**

```bash
npm run dev
```

4. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

## 🎬 Animation Architecture

### GSAP + ScrollTrigger + Lenis Integration

The project uses a clean separation of concerns:

#### 1. **GSAP Registration** (`lib/gsap.ts`)
- Registers GSAP plugins on client side
- Exports GSAP and ScrollTrigger for use in components

#### 2. **Lenis Smooth Scroll** (`lib/useLenis.ts`)
- Initializes Lenis with custom easing
- Integrates with GSAP ticker for synchronized animations
- Handles cleanup on unmount

#### 3. **Animation Hooks** (`lib/animations.ts`)
- Custom hooks for each section's animations
- Encapsulates all GSAP logic away from components
- Uses refs to target DOM elements
- Automatic cleanup with `gsap.context()`

### Animation Effects by Section

#### Hero Section
- Parallax background movement
- Image scale + rotate on scroll
- Content fade out
- Floating ingredients with independent parallax
- Entrance animations with stagger

#### Story Section
- Image reveal using clip-path animation
- Card slide in from right
- Content stagger animation

#### Menu Section (Pinned)
- Section pinning during scroll
- Plates animate in sequentially
- Scale + rotate effects
- Scroll-driven scrub animations

#### Events Section
- Split layout scroll animation
- Image moves left, card moves right
- Synchronized opacity transitions

#### Ingredients Section
- Steak zoom in effect
- Ingredients fade in with stagger
- Parallax vertical movement per item

#### Reservation Section
- Full-width parallax background
- Card scale in animation
- Form elements stagger

## 🎯 Key Features

### Performance Optimizations

1. **GPU Acceleration**: All animations use `transform` and `opacity`
2. **Image Optimization**: Next.js Image component with priority loading
3. **Code Splitting**: Dynamic imports where beneficial
4. **Memory Management**: Proper cleanup of ScrollTriggers and Lenis

### Accessibility

- Semantic HTML5 elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus states on all interactive elements
- Alt text on all images

### Responsive Design

- Mobile-first approach
- Breakpoints: `sm`, `md`, `lg`, `xl`
- Touch-friendly interactions
- Optimized images for different screen sizes

## 🛠️ Customization

### Changing Colors

Edit the color values in components or add to `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    colors: {
      primary: '#0F0F0F',
      secondary: '#111111',
      cream: '#F4F1EC',
      gold: '#C6A46C',
      muted: '#B8B8B8',
    }
  }
}
```

### Adjusting Animations

Modify animation parameters in `lib/animations.ts`:

```typescript
// Change duration
duration: 1.2

// Change easing
ease: 'power3.out'

// Change scroll trigger points
start: 'top 70%'
end: 'bottom top'
```

### Adding New Sections

1. Create component in `components/`
2. Add animation hook in `lib/animations.ts`
3. Import and use in `app/page.tsx`

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🔧 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Credits

- Images from [Unsplash](https://unsplash.com)
- Fonts from [Google Fonts](https://fonts.google.com)
- Animations powered by [GSAP](https://greensock.com/gsap/)
- Smooth scroll by [Lenis](https://github.com/studio-freight/lenis)

---

Built with ❤️ using Next.js, GSAP, and Lenis

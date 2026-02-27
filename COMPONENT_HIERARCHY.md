# Component Hierarchy & Visual Structure

## 🏗️ Page Structure

```
app/page.tsx (Main Container)
│
├── Navbar.tsx (Sticky, z-50)
│   ├── Logo (Steakhouse)
│   ├── Desktop Menu
│   │   ├── Home
│   │   ├── About Us
│   │   ├── Menu
│   │   ├── Events
│   │   ├── Contact
│   │   └── Reservations
│   ├── Language Switch (EN)
│   └── Mobile Menu (Hamburger)
│
├── Hero.tsx (Full viewport)
│   ├── Left Column
│   │   ├── Heading (Large serif)
│   │   ├── Subtext
│   │   └── CTA Button
│   └── Right Column
│       ├── Main Image (Steak visual)
│       └── Floating Elements (Salt, Herbs)
│
├── Story.tsx (Two columns)
│   ├── Left: Grill Image
│   └── Right: Cream Card
│       ├── "Discover" (Script)
│       ├── "Our Story" (Heading)
│       ├── Paragraph
│       └── Link
│
├── Menu.tsx (Grid layout)
│   ├── Section Header
│   │   ├── "Discover Our Menu" (Script)
│   │   └── "Signature Dishes" (Heading)
│   ├── Menu Grid (4 columns)
│   │   ├── Appetizer Card
│   │   ├── Main Course Card
│   │   ├── Side Dish Card
│   │   └── Dessert Card
│   └── CTA Button
│
├── Events.tsx (Split layout)
│   ├── Left: Event Image
│   └── Right: Cream Card
│       ├── "Upcoming Events" (Heading)
│       ├── Event 1
│       │   ├── Title
│       │   ├── Date & Time
│       │   └── Description
│       ├── Event 2
│       │   ├── Title
│       │   ├── Date & Time
│       │   └── Description
│       └── Reserve Link
│
├── Ingredients.tsx (Centered)
│   ├── Section Header
│   │   ├── "Quality Ingredients" (Script)
│   │   └── "Discover The Best..." (Heading)
│   ├── Center: Large Steak Visual
│   └── Ingredient Grid (6 columns)
│       ├── Premium Beef
│       ├── Fresh Herbs
│       ├── Sea Salt
│       ├── Black Pepper
│       ├── Garlic
│       └── Olive Oil
│
├── Reservation.tsx (Full width)
│   ├── Background (Gradient + Pattern)
│   ├── "Reservation" (Script)
│   ├── "Book Your Table" (Heading)
│   ├── Description
│   └── CTA Button
│
└── Footer.tsx (Three columns)
    ├── Location Column
    │   ├── Heading
    │   └── Address
    ├── Hours Column
    │   ├── Heading
    │   └── Schedule
    ├── Brand Column
    │   ├── Heading
    │   ├── Description
    │   ├── Phone
    │   └── Email
    └── Copyright Bar
```

## 🎨 Visual Layout

```
┌─────────────────────────────────────────┐
│           NAVBAR (Sticky)               │
├─────────────────────────────────────────┤
│                                         │
│  HERO                                   │
│  ┌──────────┐  ┌──────────┐           │
│  │  Text    │  │  Image   │           │
│  │  Content │  │  + Float │           │
│  └──────────┘  └──────────┘           │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│  OUR STORY                              │
│  ┌──────────┐  ┌──────────┐           │
│  │  Image   │  │  Cream   │           │
│  │          │  │  Card    │           │
│  └──────────┘  └──────────┘           │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│  MENU                                   │
│  ┌───┐ ┌───┐ ┌───┐ ┌───┐             │
│  │ 1 │ │ 2 │ │ 3 │ │ 4 │             │
│  └───┘ └───┘ └───┘ └───┘             │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│  EVENTS                                 │
│  ┌──────────┐  ┌──────────┐           │
│  │  Image   │  │  Cream   │           │
│  │          │  │  Card    │           │
│  └──────────┘  └──────────┘           │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│  INGREDIENTS                            │
│      ┌──────────┐                      │
│      │  Center  │                      │
│      │  Steak   │                      │
│      └──────────┘                      │
│  ┌─┐ ┌─┐ ┌─┐ ┌─┐ ┌─┐ ┌─┐            │
│  │1│ │2│ │3│ │4│ │5│ │6│            │
│  └─┘ └─┘ └─┘ └─┘ └─┘ └─┘            │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│  RESERVATION (Full Width BG)            │
│         Book Your Table                 │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│  FOOTER                                 │
│  ┌──────┐  ┌──────┐  ┌──────┐         │
│  │ Loc  │  │ Hours│  │ Brand│         │
│  └──────┘  └──────┘  └──────┘         │
│         Copyright                       │
│                                         │
└─────────────────────────────────────────┘
```

## 📱 Responsive Behavior

### Desktop (> 1024px)
- Two-column layouts side by side
- Menu: 4 columns
- Ingredients: 6 columns
- Full navigation menu

### Tablet (768px - 1024px)
- Two-column layouts maintained
- Menu: 2 columns
- Ingredients: 3 columns
- Full navigation menu

### Mobile (< 768px)
- Single column stacked
- Menu: 1 column
- Ingredients: 2 columns
- Hamburger menu

## 🎬 Animation Flow

```
Page Load
    ↓
Navbar slides down
    ↓
Hero text staggers in
    ↓
Hero image scales in
    ↓
[User Scrolls]
    ↓
Story slides in (left + right)
    ↓
Menu items stagger in
    ↓
Events slides in (left + right)
    ↓
Ingredients fade in
    ↓
Reservation fades up
    ↓
Footer visible
```

## 🔄 User Interactions

### Navbar
- Hover: Underline animation
- Click: Smooth scroll to section
- Scroll: Background appears
- Mobile: Menu slides in

### Buttons
- Hover: Background fill
- Hover: Text color change
- Hover: Smooth transition

### Cards
- Hover: Scale up (1.05)
- Hover: Border color change
- Hover: Shadow increase

### Links
- Hover: Arrow moves right
- Hover: Color change
- Focus: Outline visible

## 📊 Component Dependencies

```
Navbar → (none)
Hero → animations.ts
Story → animations.ts
Menu → animations.ts
Events → animations.ts
Ingredients → animations.ts
Reservation → animations.ts
Footer → (none)
```

## 🎯 Key Features by Component

**Navbar**
- Sticky positioning
- Scroll detection
- Mobile responsive
- Smooth scroll links

**Hero**
- Stagger animations
- Floating elements
- Large typography
- CTA button

**Story**
- Cream card design
- Slide animations
- Script font
- Image + text layout

**Menu**
- Grid layout
- Hover effects
- Stagger reveals
- Icon placeholders

**Events**
- Split layout
- Multiple events
- Date display
- Cream card

**Ingredients**
- Centered layout
- Grid display
- Hover effects
- Icon-based

**Reservation**
- Full-width
- Pattern overlay
- Large CTA
- Gradient background

**Footer**
- Three columns
- Contact info
- Working hours
- Copyright
```

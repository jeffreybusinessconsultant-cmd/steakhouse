# Images Implementation Guide

## 🖼️ Images Added to the Website

All images are now using Next.js `Image` component with Unsplash as the source for high-quality, professional food photography.

---

## 📸 Image Locations by Section

### 1. Hero Section
**Location:** `components/Hero.tsx`

**Image:**
- **URL:** `https://images.unsplash.com/photo-1558030006-450675393462`
- **Alt Text:** "Premium grilled steak with herbs and spices"
- **Size:** 800x600 (responsive)
- **Purpose:** Main hero image showing a beautifully grilled steak
- **Effects:** 
  - Opacity: 80%
  - Gradient overlay from bottom
  - Scale animation on load
  - Rounded corners

**Additional Elements:**
- Floating salt icon (animated)
- Floating herbs icon (animated)
- Gradient overlays

---

### 2. Our Story Section
**Location:** `components/Story.tsx`

**Image:**
- **URL:** `https://images.unsplash.com/photo-1544025162-d76694265947`
- **Alt Text:** "Chef grilling premium steaks over open flame"
- **Size:** 800x600 (responsive)
- **Purpose:** Shows the cooking process and craftsmanship
- **Effects:**
  - Gradient overlay from bottom
  - Slide-in animation from left
  - Rounded corners
  - Full height container

---

### 3. Menu Section
**Location:** `components/Menu.tsx`

**4 Menu Item Images:**

#### Appetizer
- **URL:** `https://images.unsplash.com/photo-1625944525533-473f1a3d54e7`
- **Alt Text:** "Beef Carpaccio with Arugula"
- **Purpose:** Showcases the appetizer dish

#### Main Course
- **URL:** `https://images.unsplash.com/photo-1600891964092-4316c288032e`
- **Alt Text:** "Prime Ribeye Steak 16oz"
- **Purpose:** Showcases the signature steak dish

#### Side Dish
- **URL:** `https://images.unsplash.com/photo-1543339494-b4cd4f7ba686`
- **Alt Text:** "Truffle Mac & Cheese"
- **Purpose:** Showcases the side dish

#### Dessert
- **URL:** `https://images.unsplash.com/photo-1624353365286-3f8d62daad51`
- **Alt Text:** "Chocolate Lava Cake"
- **Purpose:** Showcases the dessert

**Effects on All Menu Images:**
- Hover scale effect (110%)
- Gradient overlay from bottom
- Staggered reveal animations
- Rounded corners
- Smooth transitions

---

### 4. Events Section
**Location:** `components/Events.tsx`

**Image:**
- **URL:** `https://images.unsplash.com/photo-1555939594-58d7cb561ad1`
- **Alt Text:** "Outdoor barbecue party with grilled meats and guests"
- **Size:** 800x600 (responsive)
- **Purpose:** Shows the event atmosphere
- **Effects:**
  - Gradient overlay from bottom
  - Slide-in animation from left
  - Rounded corners
  - Full height container

---

### 5. Ingredients Section
**Location:** `components/Ingredients.tsx`

**Image:**
- **URL:** `https://images.unsplash.com/photo-1603360946369-dc9bb6258143`
- **Alt Text:** "Premium raw steak with fresh ingredients"
- **Size:** 600x320 (responsive)
- **Purpose:** Showcases raw ingredients and quality
- **Effects:**
  - Gradient overlay from bottom
  - Fade-in animation
  - Rounded corners
  - Centered display

---

### 6. Reservation Section
**Location:** `components/Reservation.tsx`

**Image:**
- **URL:** `https://images.unsplash.com/photo-1517248135467-4c7edcad34c4`
- **Alt Text:** "Elegant restaurant interior"
- **Size:** 1600x900 (full width, responsive)
- **Purpose:** Background image showing restaurant ambiance
- **Effects:**
  - Opacity: 20%
  - Multiple gradient overlays
  - Full-width background
  - Parallax-ready

---

## 🎨 Image Optimization Features

### Next.js Image Component Benefits
- ✅ Automatic image optimization
- ✅ Lazy loading by default
- ✅ Responsive images (srcset)
- ✅ WebP format when supported
- ✅ Blur placeholder support
- ✅ Priority loading for hero image

### Configuration
**File:** `next.config.ts`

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

## 📐 Image Sizes by Section

| Section | Width | Height | Aspect Ratio |
|---------|-------|--------|--------------|
| Hero | 800px | 600px | 4:3 |
| Story | 800px | 600px | 4:3 |
| Menu Items | 400px | 300px | 4:3 |
| Events | 800px | 600px | 4:3 |
| Ingredients | 600px | 320px | 16:9 |
| Reservation | 1600px | 900px | 16:9 |

---

## 🎭 Visual Effects Applied

### Gradient Overlays
All images use gradient overlays to ensure text readability:
```css
bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent
bg-gradient-to-t from-[#0F0F0F]/60 to-transparent
```

### Hover Effects
Menu item images have hover effects:
```css
group-hover:scale-110 transition-transform duration-500
```

### Animations
- **Hero:** Scale in on page load
- **Story:** Slide in from left
- **Menu:** Staggered fade-in on scroll
- **Events:** Slide in from left
- **Ingredients:** Fade in on scroll
- **Reservation:** Static background

---

## 🔄 Replacing Images

### Option 1: Use Your Own Images
1. Add images to `/public/images/` folder
2. Update image paths in components:
```tsx
// Before
src="https://images.unsplash.com/photo-..."

// After
src="/images/your-image.jpg"
```

### Option 2: Use Different Unsplash Images
1. Visit [Unsplash.com](https://unsplash.com)
2. Search for food/restaurant images
3. Copy the image URL
4. Update the `src` prop in components
5. Update the `alt` text accordingly

### Option 3: Use Your Own CDN
1. Upload images to your CDN
2. Add CDN domain to `next.config.ts`:
```typescript
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'your-cdn.com',
      pathname: '/**',
    },
  ],
}
```
3. Update image URLs in components

---

## 📱 Responsive Behavior

All images are fully responsive using Next.js Image component:

### Desktop (> 1024px)
- Full resolution images
- Optimal quality
- Fast loading with optimization

### Tablet (768px - 1024px)
- Medium resolution
- Maintained aspect ratios
- Optimized file sizes

### Mobile (< 768px)
- Smaller resolution
- Maintained aspect ratios
- Fastest loading times
- Touch-optimized

---

## ♿ Accessibility

All images include:
- ✅ Descriptive `alt` text
- ✅ Proper semantic HTML
- ✅ Sufficient color contrast with overlays
- ✅ Keyboard navigation support
- ✅ Screen reader friendly

---

## 🚀 Performance

### Optimization Techniques Used
1. **Lazy Loading:** Images load as user scrolls
2. **WebP Format:** Automatic conversion when supported
3. **Responsive Images:** Different sizes for different screens
4. **Priority Loading:** Hero image loads first
5. **Blur Placeholder:** Can be added for better UX

### Adding Blur Placeholder (Optional)
```tsx
<Image
  src="..."
  alt="..."
  fill
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..."
/>
```

---

## 📊 Image Summary

**Total Images:** 10
- Hero: 1
- Story: 1
- Menu: 4
- Events: 1
- Ingredients: 1
- Reservation: 1 (background)
- Footer: 0

**Total Size (Optimized):** ~2-3MB (before Next.js optimization)
**After Optimization:** ~500KB-1MB (estimated)

---

## 🎯 Image Quality Settings

Current settings in Unsplash URLs:
- `w=800` - Width 800px
- `w=400` - Width 400px (menu items)
- `w=600` - Width 600px (ingredients)
- `w=1600` - Width 1600px (reservation bg)
- `q=80` - Quality 80% (good balance)

To adjust quality, change the `q` parameter:
- `q=100` - Maximum quality (larger file)
- `q=80` - High quality (recommended)
- `q=60` - Medium quality (smaller file)

---

## 🔧 Troubleshooting

### Images Not Loading?
1. Check `next.config.ts` has correct domain
2. Restart dev server after config changes
3. Clear browser cache
4. Check network tab for errors

### Images Loading Slowly?
1. Reduce image quality (`q` parameter)
2. Use smaller dimensions
3. Enable blur placeholder
4. Check internet connection

### Images Look Blurry?
1. Increase quality parameter
2. Use larger source images
3. Check device pixel ratio
4. Verify image dimensions

---

## 📝 Best Practices

1. **Always use descriptive alt text**
2. **Optimize images before uploading**
3. **Use appropriate image formats** (WebP, JPEG)
4. **Set proper dimensions** to avoid layout shift
5. **Use priority for above-fold images**
6. **Test on multiple devices**
7. **Monitor performance metrics**

---

## 🎨 Image Credits

All images are from [Unsplash](https://unsplash.com) - free high-quality photos.

**Photographers:**
- Hero: Emerson Vieira
- Story: Evan Wise
- Menu Items: Various contributors
- Events: Jay Wennington
- Ingredients: Lukas
- Reservation: Jay Wennington

**License:** Free to use under Unsplash License

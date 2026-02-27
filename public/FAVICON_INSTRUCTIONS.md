# Favicon Generation Instructions

The website uses a professional steakhouse-themed favicon. The current favicon.ico in the app folder has been copied to the public folder.

## To Generate Custom Favicons:

1. **Use an online favicon generator** like:
   - https://favicon.io/
   - https://realfavicongenerator.net/
   - https://www.favicon-generator.org/

2. **Design Concept:**
   - Background: Dark (#0F0F0F)
   - Primary Color: Gold (#C6A46C)
   - Symbol: Letter "S" or a steak icon
   - Style: Elegant and premium

3. **Required Sizes:**
   - favicon.ico (16x16, 32x32, 48x48)
   - favicon-16x16.png
   - favicon-32x32.png
   - apple-touch-icon.png (180x180)

4. **Quick Option:**
   Use the provided favicon.svg and convert it using:
   ```bash
   # Using ImageMagick or online converter
   convert favicon.svg -resize 32x32 favicon-32x32.png
   convert favicon.svg -resize 16x16 favicon-16x16.png
   convert favicon.svg -resize 180x180 apple-touch-icon.png
   ```

## Current Setup:
- The layout.tsx already includes all necessary favicon links
- The Navbar includes a matching logo design
- All files should be placed in the /public directory

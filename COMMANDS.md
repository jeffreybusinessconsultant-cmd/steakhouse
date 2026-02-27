# Command Reference

## Essential Commands

### Installation
```bash
# Install all dependencies
npm install

# Install specific package
npm install <package-name>

# Install dev dependency
npm install -D <package-name>
```

### Development
```bash
# Start development server (http://localhost:3000)
npm run dev

# Start with different port
npm run dev -- -p 3001
```

### Building
```bash
# Create production build
npm run build

# Start production server
npm start

# Build and start
npm run build && npm start
```

### Code Quality
```bash
# Run ESLint
npm run lint

# Fix ESLint errors automatically
npm run lint -- --fix
```

### Cleaning
```bash
# Remove build folder
rm -rf .next

# Remove node_modules
rm -rf node_modules

# Clean install
rm -rf node_modules package-lock.json
npm install

# Full clean and rebuild
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

## Package Management

### Check Versions
```bash
# Check installed packages
npm list

# Check specific package
npm list gsap
npm list @studio-freight/lenis

# Check outdated packages
npm outdated
```

### Update Packages
```bash
# Update all packages
npm update

# Update specific package
npm update gsap

# Update to latest (breaking changes possible)
npm install gsap@latest
```

## Troubleshooting Commands

### GSAP Issues
```bash
# Reinstall GSAP
npm uninstall gsap
npm install gsap@^3.12.5

# Check GSAP version
npm list gsap
```

### Lenis Issues
```bash
# Reinstall Lenis
npm uninstall @studio-freight/lenis
npm install @studio-freight/lenis@^1.0.42

# Check Lenis version
npm list @studio-freight/lenis
```

### Build Issues
```bash
# Clear Next.js cache
rm -rf .next

# Clear all caches and rebuild
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

### TypeScript Issues
```bash
# Check TypeScript errors
npm run lint

# Rebuild TypeScript
npx tsc --noEmit
```

## Git Commands

### Initial Setup
```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Add remote
git remote add origin <your-repo-url>

# Push to GitHub
git push -u origin main
```

### Regular Workflow
```bash
# Check status
git status

# Add changes
git add .

# Commit changes
git commit -m "Your message"

# Push changes
git push

# Pull changes
git pull
```

## Deployment Commands

### Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Manual Deployment
```bash
# Build for production
npm run build

# The .next folder contains your build
# Deploy this folder along with:
# - package.json
# - package-lock.json
# - public/
# - next.config.ts
```

## Development Workflow

### Starting Fresh
```bash
# 1. Clone or download project
# 2. Install dependencies
npm install

# 3. Start development
npm run dev

# 4. Open browser
# Navigate to http://localhost:3000
```

### Making Changes
```bash
# 1. Make your changes in code
# 2. Save files (hot reload automatic)
# 3. Check browser for updates
# 4. Check console for errors
```

### Before Committing
```bash
# 1. Run linter
npm run lint

# 2. Build to check for errors
npm run build

# 3. Test production build
npm start

# 4. Commit if everything works
git add .
git commit -m "Your changes"
git push
```

## Testing Commands

### Manual Testing
```bash
# Start dev server
npm run dev

# In another terminal, test build
npm run build
npm start
```

### Check for Issues
```bash
# TypeScript errors
npx tsc --noEmit

# ESLint errors
npm run lint

# Build errors
npm run build
```

## Performance Commands

### Analyze Bundle
```bash
# Install analyzer
npm install -D @next/bundle-analyzer

# Add to next.config.ts:
# const withBundleAnalyzer = require('@next/bundle-analyzer')({
#   enabled: process.env.ANALYZE === 'true',
# })

# Analyze
ANALYZE=true npm run build
```

### Check Build Size
```bash
# Build and see output
npm run build

# Output shows page sizes
```

## Useful Scripts

### Add to package.json
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "clean": "rm -rf .next",
    "fresh": "rm -rf .next node_modules && npm install"
  }
}
```

### Run Custom Scripts
```bash
# Clean build folder
npm run clean

# Fresh install
npm run fresh
```

## Environment Variables

### Create .env.local
```bash
# Create file
touch .env.local

# Add variables
echo "NEXT_PUBLIC_API_URL=https://api.example.com" >> .env.local
```

### Use in Code
```typescript
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
```

## Port Management

### Change Port
```bash
# Use different port
npm run dev -- -p 3001

# Or set in package.json
"dev": "next dev -p 3001"
```

### Kill Port Process
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

## Quick Reference

### Most Used Commands
```bash
npm install          # Install dependencies
npm run dev          # Start development
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Check code quality
```

### Emergency Commands
```bash
# Something broken? Try these in order:

# 1. Clear cache
rm -rf .next

# 2. Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# 3. Check for errors
npm run lint
npm run build

# 4. If still broken, check:
# - Node version (should be 18+)
# - npm version (should be 9+)
# - Console errors in browser
# - Terminal errors
```

## Node/NPM Version

### Check Versions
```bash
# Check Node version
node --version
# Should be 18.x or higher

# Check npm version
npm --version
# Should be 9.x or higher
```

### Update Node/NPM
```bash
# Update npm
npm install -g npm@latest

# Update Node
# Download from nodejs.org
# Or use nvm (Node Version Manager)
```

## Help Commands

### Get Help
```bash
# npm help
npm help

# Next.js help
npx next --help

# Package info
npm info <package-name>

# View package documentation
npm docs <package-name>
```

## Summary

### Daily Development
```bash
npm run dev          # Start working
# Make changes, save, test
npm run lint         # Check code
git add .            # Stage changes
git commit -m "msg"  # Commit
git push             # Push to remote
```

### Before Deployment
```bash
npm run build        # Test build
npm start            # Test production
# If all good, deploy
```

### When Things Break
```bash
rm -rf .next node_modules
npm install
npm run build
# Check console for specific errors
```

---

**Pro Tips:**
- Always run `npm run build` before deploying
- Use `npm run lint` to catch errors early
- Keep dependencies updated regularly
- Clear cache if seeing weird issues
- Check browser console for client errors
- Check terminal for server errors

---

*Keep this file handy for quick command reference!*

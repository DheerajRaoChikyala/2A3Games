# Deployment Guide

## Prerequisites
- Install dependencies: `npm install`
- Build the project: `npm run build`

## Deployment Options

### 1. Vercel (Recommended)
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow prompts to deploy

Or use the Vercel dashboard:
- Connect your GitHub repo at https://vercel.com
- Vercel will auto-detect settings from `vercel.json`

### 2. Netlify
1. Install Netlify CLI: `npm i -g netlify-cli`
2. Run: `netlify deploy --prod`

Or use Netlify dashboard:
- Drag and drop the `dist` folder at https://app.netlify.com/drop
- Or connect your GitHub repo

### 3. GitHub Pages
1. Enable GitHub Pages in repo settings
2. Set source to "GitHub Actions"
3. Push to main branch - workflow will auto-deploy

### 4. Custom Server
Build and serve the `dist` folder:
```bash
npm run build
npx serve dist -p 3000
```

## Build Output
- Build command: `npm run build`
- Output directory: `dist`
- All routes redirect to `index.html` for SPA routing

## Environment Variables
If you need environment variables, create `.env.production`:
```
VITE_API_URL=https://your-api.com
```

Access in code: `import.meta.env.VITE_API_URL`

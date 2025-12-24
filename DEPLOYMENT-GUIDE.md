# 🚀 Caviar Records - Deployment Guide

## Quick Start: Deploy in 5 Minutes with Vercel

### Step 1: Prepare Your Code for GitHub

1. **Download all your project files** from Figma Make
2. Make sure you have all these files in a folder on your computer

### Step 2: Upload to GitHub

#### Option A: Using GitHub Desktop (Easiest for Non-Developers)

1. **Download GitHub Desktop:**
   - Go to [desktop.github.com](https://desktop.github.com)
   - Install GitHub Desktop

2. **Create GitHub Account:**
   - Go to [github.com](https://github.com)
   - Sign up for a free account

3. **Create New Repository:**
   - Open GitHub Desktop
   - Click "File" → "New Repository"
   - Repository Name: `caviar-records`
   - Local Path: Choose where you saved the project
   - Click "Create Repository"

4. **Add Your Files:**
   - Copy all your Caviar Records files into this repository folder
   - GitHub Desktop will show all the files
   - Type a message: "Initial commit - Caviar Records website"
   - Click "Commit to main"

5. **Publish to GitHub:**
   - Click "Publish repository"
   - Uncheck "Keep this code private" (or keep it private, up to you)
   - Click "Publish repository"

#### Option B: Using Command Line (For Developers)

```bash
# Navigate to your project folder
cd caviar-records

# Initialize git repository
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit - Caviar Records website"

# Create repository on GitHub (go to github.com/new)
# Then link and push:
git remote add origin https://github.com/YOUR_USERNAME/caviar-records.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy with Vercel (FREE & INSTANT)

1. **Go to Vercel:**
   - Visit [vercel.com](https://vercel.com)
   - Click "Sign Up" (use your GitHub account to sign in)

2. **Import Your Project:**
   - Click "Add New..." → "Project"
   - You'll see your GitHub repositories
   - Click "Import" next to `caviar-records`

3. **Configure (Vercel auto-detects everything!):**
   - Framework Preset: **Vite** (auto-detected)
   - Build Command: `npm run build` (auto-filled)
   - Output Directory: `dist` (auto-filled)
   - Click "Deploy"

4. **Wait 1-2 Minutes:**
   - Vercel will build and deploy your site
   - You'll get a live URL like: `caviar-records.vercel.app`

5. **Done! 🎉**
   - Your website is now LIVE on the internet!
   - Share the URL with anyone

### Step 4: Add Custom Domain (Optional)

1. **Buy a Domain:**
   - Recommended: [Namecheap](https://namecheap.com), [GoDaddy](https://godaddy.com), or [Google Domains](https://domains.google)
   - Search for: `caviarrecords.com` or similar
   - Purchase ($10-15/year typically)

2. **Connect to Vercel:**
   - In Vercel project, go to "Settings" → "Domains"
   - Enter your domain: `caviarrecords.com`
   - Follow Vercel's instructions to update DNS settings
   - Wait 24-48 hours for DNS propagation
   - Your site will be live at `caviarrecords.com`!

---

## Alternative: Netlify Deployment

### Quick Netlify Deploy

1. **Go to Netlify:**
   - Visit [netlify.com](https://netlify.com)
   - Sign up with GitHub

2. **Deploy:**
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub → Select `caviar-records`
   - Build settings (should auto-fill):
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

3. **Done!**
   - Get a URL like: `caviar-records.netlify.app`

---

## Alternative: GitHub Pages (Free, but more steps)

### GitHub Pages Setup

1. **Install gh-pages package:**
```bash
npm install --save-dev gh-pages
```

2. **Update package.json:**

Add these lines to your `package.json`:

```json
{
  "homepage": "https://YOUR_GITHUB_USERNAME.github.io/caviar-records",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

Replace `YOUR_GITHUB_USERNAME` with your actual GitHub username.

3. **Update vite.config.ts:**

```javascript
import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/caviar-records/', // Add this line
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

4. **Deploy:**
```bash
npm run deploy
```

5. **Enable GitHub Pages:**
   - Go to your repository on GitHub
   - Click "Settings" → "Pages"
   - Source: Select `gh-pages` branch
   - Click "Save"
   - Your site will be live at: `https://YOUR_USERNAME.github.io/caviar-records`

---

## Troubleshooting

### Issue: "Page not found" when refreshing on routes

**Solution for Vercel:** Create `vercel.json` in root:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

**Solution for Netlify:** Create `public/_redirects`:

```
/*    /index.html   200
```

### Issue: Images not loading

- Check that all image files are in the correct location
- Verify import paths are correct
- Check browser console for errors

### Issue: Build fails

1. Delete `node_modules` folder
2. Delete `package-lock.json`
3. Run `npm install` again
4. Run `npm run build`

---

## 🎯 Recommended: Vercel

**Why Vercel is the best choice:**
- ✅ Absolutely FREE for personal projects
- ✅ Auto-deploys when you push to GitHub
- ✅ Free SSL certificate (HTTPS)
- ✅ Lightning fast global CDN
- ✅ Easy custom domain setup
- ✅ Automatic optimizations
- ✅ No credit card required
- ✅ 5-minute setup

---

## Need Help?

If you encounter any issues:
1. Check the error message carefully
2. Search the error on Google
3. Check Vercel/Netlify documentation
4. Email your developer

**Your website is ready to go live! 🚀**

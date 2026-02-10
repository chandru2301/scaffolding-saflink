# Quick Netlify Deployment Guide

Your application is ready to deploy! Follow these steps:

## ✅ Pre-Deployment Checklist

- ✅ `netlify.toml` configured
- ✅ Build command: `npm ci && npm run build`
- ✅ Publish directory: `dist/saflink-ui/browser`
- ✅ SPA redirects configured
- ✅ Node version: 18
- ✅ CSS budget limits increased
- ✅ All routes configured

## 🚀 Deployment Methods

### Method 1: Netlify Dashboard (Recommended)

1. **Push your code to Git:**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Go to Netlify Dashboard:**
   - Visit https://app.netlify.com
   - Click "Add new site" → "Import an existing project"
   - Connect your Git provider (GitHub, GitLab, or Bitbucket)
   - Select your repository

3. **Configure Build Settings:**
   - **Base directory**: `saflinkUI` (if your repo root contains the saflinkUI folder)
   - **Build command**: `npm ci && npm run build` (or leave default - uses netlify.toml)
   - **Publish directory**: `dist/saflink-ui/browser` (or leave default - uses netlify.toml)
   - Click "Deploy site"

4. **Wait for Deployment:**
   - Netlify will install dependencies and build your app
   - The site will be live once the build completes
   - You'll get a URL like: `https://your-site-name.netlify.app`

### Method 2: Netlify CLI

1. **Install Netlify CLI (if not already installed):**
   ```bash
   npm install -g netlify-cli
   ```

2. **Navigate to project:**
   ```bash
   cd saflinkUI
   ```

3. **Login to Netlify:**
   ```bash
   netlify login
   ```

4. **Link to existing site or create new:**
   ```bash
   netlify init
   ```
   - Choose: Create & configure a new site
   - Or: Link this directory to an existing site
   - Build command: `npm ci && npm run build` (or press Enter for default)
   - Publish directory: `dist/saflink-ui/browser` (or press Enter for default)

5. **Deploy to production:**
   ```bash
   netlify deploy --prod
   ```

### Method 3: Drag & Drop (Quick Test)

1. **Build locally:**
   ```bash
   cd saflinkUI
   npm install
   npm run build
   ```

2. **Go to Netlify:**
   - Visit https://app.netlify.com/drop
   - Drag and drop the `dist/saflink-ui/browser` folder

## 📋 Build Configuration

Your `netlify.toml` is configured with:
- **Build command**: `npm ci && npm run build`
- **Publish directory**: `dist/saflink-ui/browser`
- **Node version**: 18
- **SPA redirects**: All routes redirect to `/index.html`

## 🔍 Troubleshooting

### Build Fails
- Check build logs in Netlify dashboard
- Ensure Node.js version is 18+ (configured in netlify.toml)
- Verify all dependencies are in package.json

### Routing Issues
- Ensure `_redirects` file is in `src/` folder (it's copied to dist during build)
- Check that netlify.toml redirects are configured correctly

### Assets Not Loading
- Verify asset paths use relative paths
- Check that assets are included in angular.json

### CSS Budget Errors
- Already fixed! Budget limits are set to 10kb warning / 15kb error

## ✨ After Deployment

1. **Test your site:**
   - Visit the Netlify URL
   - Test navigation (Home, Certificates, etc.)
   - Test responsive design on mobile

2. **Custom Domain (Optional):**
   - Go to Site settings → Domain management
   - Add your custom domain
   - Follow DNS configuration instructions

3. **Environment Variables (if needed):**
   - Go to Site settings → Environment variables
   - Add any required variables
   - Redeploy

## 🎉 Success!

Your Saflink UI application should now be live on Netlify!

**Features deployed:**
- ✅ Home page with hero slider
- ✅ Certificates page with category filtering
- ✅ Responsive navigation
- ✅ Modern, professional UI
- ✅ All routes working


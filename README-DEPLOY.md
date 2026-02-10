# Deploying Saflink UI to Netlify

This guide will help you deploy the Saflink Angular application to Netlify.

## Prerequisites

1. A Netlify account (sign up at [netlify.com](https://www.netlify.com))
2. Git repository (GitHub, GitLab, or Bitbucket)
3. Node.js 18+ installed locally (for testing builds)

## Deployment Methods

### Method 1: Deploy via Netlify Dashboard (Recommended)

1. **Push your code to Git**
   ```bash
   git add .
   git commit -m "Prepare for Netlify deployment"
   git push origin main
   ```

2. **Connect to Netlify**
   - Go to [app.netlify.com](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your Git provider (GitHub, GitLab, or Bitbucket)
   - Select your repository

3. **Configure Build Settings**
   - **Base directory**: `saflinkUI` (if your repo root contains the saflinkUI folder)
   - **Build command**: `npm run build` (or leave default - it will use netlify.toml)
   - **Publish directory**: `dist/saflink-ui` (or leave default - it will use netlify.toml)
   - Click "Deploy site"

4. **Wait for Deployment**
   - Netlify will install dependencies and build your app
   - The site will be live once the build completes

### Method 2: Deploy via Netlify CLI

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Navigate to project directory**
   ```bash
   cd saflinkUI
   ```

3. **Login to Netlify**
   ```bash
   netlify login
   ```

4. **Initialize Netlify site**
   ```bash
   netlify init
   ```
   - Follow the prompts to create a new site or link to an existing one
   - Choose your build command (default: `npm run build`)
   - Choose your publish directory (default: `dist/saflink-ui`)

5. **Deploy**
   ```bash
   netlify deploy --prod
   ```

### Method 3: Drag and Drop

1. **Build the project locally**
   ```bash
   cd saflinkUI
   npm install
   npm run build
   ```

2. **Go to Netlify Dashboard**
   - Visit [app.netlify.com](https://app.netlify.com)
   - Drag and drop the `dist/saflink-ui` folder to the deploy area

## Configuration Files

The project includes:
- `netlify.toml` - Netlify configuration with build settings and redirects
- `src/_redirects` - SPA routing support (copied to dist during build)

## Environment Variables

If you need to set environment variables:
1. Go to Site settings → Environment variables
2. Add any required variables
3. Redeploy the site

## Custom Domain

To add a custom domain:
1. Go to Site settings → Domain management
2. Click "Add custom domain"
3. Follow the DNS configuration instructions

## Continuous Deployment

Once connected to Git, Netlify will automatically deploy:
- Every push to the main branch (production)
- Pull requests will create preview deployments

## Troubleshooting

### Build Fails
- Check the build logs in Netlify dashboard
- Ensure Node.js version is 18+ (configured in netlify.toml)
- Verify all dependencies are in package.json

### Routing Issues
- Ensure `_redirects` file is in the dist folder
- Check that netlify.toml redirects are configured correctly

### Assets Not Loading
- Verify asset paths use relative paths (not absolute)
- Check that assets are included in angular.json

## Support

For more information, visit:
- [Netlify Documentation](https://docs.netlify.com/)
- [Angular Deployment Guide](https://angular.io/guide/deployment)


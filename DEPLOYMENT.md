# Deployment Guide

## Upload to GitHub

### Step 1: Create a New Repository
1. Go to [GitHub](https://github.com/ditimahajan)
2. Click the **"+"** icon in the top right → **"New repository"**
3. Repository name: `portfolio` (or any name you prefer)
4. Description: "Personal Portfolio Website"
5. Set to **Public**
6. **DO NOT** initialize with README, .gitignore, or license
7. Click **"Create repository"**

### Step 2: Push Your Code
Open your terminal in the project folder and run these commands:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit your changes
git commit -m "Initial portfolio commit"

# Add your GitHub repository as remote
git remote add origin https://github.com/ditimahajan/portfolio.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Deploy to Vercel (Free Hosting)

### Option 1: Deploy via Vercel Website
1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login with your GitHub account
3. Click **"Add New Project"**
4. Import your `portfolio` repository
5. Vercel will auto-detect Next.js settings
6. Click **"Deploy"**
7. Your site will be live at `https://your-portfolio.vercel.app`

### Option 2: Deploy via CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts
```

## Custom Domain (Optional)
Once deployed on Vercel:
1. Go to your project settings
2. Navigate to **Domains**
3. Add your custom domain
4. Follow DNS configuration instructions

# Quick Netlify Deployment Guide

## Option 1: Netlify Drop (Easiest - No Git Required) ⭐

1. Go to: https://app.netlify.com/drop
2. Drag & drop your entire project folder (`Passionis marketing/`)
3. Wait for deployment (takes ~30 seconds)
4. You'll get a temporary URL like: `https://[random-id].netlify.app`
5. To use your custom domain:
   - In Netlify Dashboard, go to "Domain Settings"
   - Add custom domain: `Passionismarketing.com`
   - Update your domain DNS (see below)

---

## Option 2: GitHub + Netlify (Recommended for Updates)

### Step 1: Create GitHub Account & Repo
1. Create free account: https://github.com
2. Create new public repo: `passionis-marketing`
3. Clone locally: `git clone [repo-url]`
4. Copy all project files into the cloned folder

### Step 2: Push to GitHub
```bash
cd passionis-marketing
git add .
git commit -m "Initial commit: Passionis Marketing website"
git push -u origin main
```

### Step 3: Connect to Netlify
1. Go to: https://app.netlify.com
2. Click "New site from Git"
3. Connect GitHub
4. Select your repo
5. Deploy settings:
   - Build command: (leave empty)
   - Publish directory: `.`
6. Click Deploy
7. Get auto-deployed URL

---

## Update DNS for Custom Domain

Once deployed, update your domain registrar:

### Using Netlify's Nameservers (Recommended)
1. In Netlify, go to Domain Settings
2. Copy the 4 nameservers provided
3. Go to your domain registrar (GoDaddy, Namecheap, etc.)
4. Replace nameservers with Netlify's
5. Wait 24-48 hours for propagation

### Using CNAME Record (Alternative)
1. In Netlify Dashboard, get your deploy URL
2. Go to domain registrar DNS settings
3. Create CNAME record:
   - Name: `www`
   - Value: `[your-netlify-domain].netlify.app`
4. Create A record pointing to Netlify IP (check Netlify docs)

---

## Immediate Action:

**Choose one:**
- **Option 1 (5 minutes)**: Go to https://app.netlify.com/drop and drag-drop your folder
- **Option 2 (15 minutes)**: Set up GitHub + Netlify for auto-updates

---

## Once Live:
1. Register with Google Search Console
2. Submit sitemap: `https://Passionismarketing.com/sitemap.xml`
3. Add GA4 ID and deploy
4. Monitor search ranking in 30 days

**Site is production-ready!** Just need hosting now.

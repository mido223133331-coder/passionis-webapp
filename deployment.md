# Passionis Marketing — Deployment Guide

## Domain: https://Passionismarketing.com/

This guide covers deploying the site to production.

---

## Quick Deployment Options

### Option 1: **Netlify** (Recommended - Easiest)
1. Connect your GitHub repo to Netlify
2. Set build command: (leave empty - static site)
3. Set publish directory: `.` (root)
4. Deploy site
5. Add custom domain in Netlify Dashboard → Domain settings
6. Point DNS to Netlify nameservers

### Option 2: **GitHub Pages** + Custom Domain
1. Push code to GitHub repo
2. Enable GitHub Pages in repo Settings → Pages
3. Select branch: `main` (or your default)
4. In domain registrar DNS settings, create CNAME record:
   - Name: `www`
   - Value: `yourusername.github.io`
5. In GitHub Pages settings, add custom domain: `Passionismarketing.com`

### Option 3: **Traditional Hosting** (cPanel/WHM)
1. Upload all files via FTP to public_html/
2. Upload `.htaccess` for URL rewriting & security
3. Ensure `.htaccess` is in root directory
4. Update DNS A record to host's IP
5. SSL certificate auto-installed (most hosts)

### Option 4: **Vercel**
1. Import GitHub repo to Vercel
2. Configure build: Framework = Other (static)
3. Publish directory: `.`
4. Deploy
5. Add custom domain in Project Settings

---

## Pre-Launch Checklist

- [x] Sitemap created (`sitemap.xml`)
- [x] Robots.txt configured (`robots.txt`)
- [x] Canonical URLs added to HTML
- [x] Open Graph meta tags updated
- [x] Schema.org JSON-LD structured data
- [x] Security headers configured (`.htaccess`)
- [x] Analytics placeholder ready (replace `G-XXXXXXXXXX` with your GA4 ID)
- [ ] SSL certificate active (auto on most platforms)
- [ ] DNS propagation (24-48 hours)
- [ ] Google Search Console registration
- [ ] Bing Webmaster Tools registration

---

## Post-Launch: Search Engine Registration

### Google Search Console
1. Go to: https://search.google.com/search-console
2. Add property: `https://Passionismarketing.com`
3. Verify ownership (DNS or HTML file upload)
4. Submit sitemap: `https://Passionismarketing.com/sitemap.xml`
5. Monitor indexation & search performance

### Bing Webmaster Tools
1. Go to: https://www.bing.com/webmaster
2. Add site: `https://Passionismarketing.com`
3. Verify & submit sitemap

### Yandex (if targeting Russian/CIS markets)
1. Go to: https://webmaster.yandex.com
2. Add site and verify

---

## Analytics Setup

1. Go to: https://analytics.google.com
2. Create new GA4 property for `Passionismarketing.com`
3. Get your **Measurement ID** (format: `G-XXXXXXXXXX`)
4. Replace placeholder in `home.html`:
   ```javascript
   var GA_ID = 'G-XXXXXXXXXX'; // ← Replace with your ID
   ```
5. Deploy updated file
6. Wait 24-48 hours for data collection to start

---

## Image Optimization (Optional but Recommended)

Convert images to WebP format for faster loading:
- `.png` → `.webp` (50-80% size reduction)
- `.jpg` → `.webp` (25-35% size reduction)

Update image references in HTML accordingly.

---

## SSL Certificate

- **Netlify/Vercel**: Auto-enabled (free)
- **GitHub Pages**: Auto-enabled (free)
- **Traditional Hosting**: Usually auto-installed; verify in cPanel

---

## Performance Tips

1. Minify CSS/JS (optional - current build is already lightweight)
2. Enable Gzip compression (`.htaccess` configured)
3. Use CDN for images (optional - consider Cloudflare)
4. Add service worker for offline support (advanced)

---

## Monitoring

- Google Analytics: Track traffic, conversions, user behavior
- Google Search Console: Monitor search queries, CTR, indexation
- Site health: Check monthly for broken links, 404s, crawl errors

---

## Support

For technical issues:
- Netlify Support: https://support.netlify.com
- GitHub Pages: https://docs.github.com/en/pages
- Vercel Support: https://vercel.com/support

---

**Site ready for launch!** 🚀

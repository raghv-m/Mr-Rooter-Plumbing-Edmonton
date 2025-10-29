# Deployment Guide - Mr. Rooter Plumbing Edmonton

This guide covers deploying your website to various hosting platforms.

## 🚀 Quick Deploy Options

### Option 1: Vercel (Recommended)

Vercel offers the best performance for Vite + React applications with automatic deployments.

1. **Install Vercel CLI**:
```bash
npm install -g vercel
```

2. **Deploy**:
```bash
vercel
```

3. **Production Deploy**:
```bash
vercel --prod
```

**Advantages**:
- Automatic HTTPS
- Global CDN
- Zero configuration
- Automatic deployments from Git
- Free tier available

### Option 2: Netlify

1. **Install Netlify CLI**:
```bash
npm install -g netlify-cli
```

2. **Build the project**:
```bash
npm run build
```

3. **Deploy**:
```bash
netlify deploy --prod --dir=dist
```

**Advantages**:
- Easy setup
- Form handling
- Serverless functions
- Free tier available

### Option 3: GitHub Pages

1. **Install gh-pages**:
```bash
npm install -D gh-pages
```

2. **Update vite.config.js**:
```javascript
export default defineConfig({
  base: '/your-repo-name/',
  // ... rest of config
})
```

3. **Add deploy script to package.json**:
```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

4. **Deploy**:
```bash
npm run deploy
```

### Option 4: Traditional Web Hosting (cPanel, etc.)

1. **Build the project**:
```bash
npm run build
```

2. **Upload the `dist` folder** to your web server's public directory (usually `public_html` or `www`)

3. **Configure .htaccess** for React Router (if using Apache):
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

## 🔧 Pre-Deployment Checklist

### 1. Update Contact Information
- [ ] Phone numbers in all components
- [ ] Email addresses
- [ ] Business address
- [ ] Social media links

### 2. Configure Environment Variables
Create a `.env.production` file:
```env
VITE_SITE_URL=https://yourdomain.com
VITE_PHONE=7804293600
VITE_EMAIL=info@mrrooteredmonton.ca
```

### 3. SEO Configuration
- [ ] Update sitemap.xml with your domain
- [ ] Configure robots.txt
- [ ] Set up Google Analytics
- [ ] Set up Google Search Console
- [ ] Configure Google My Business

### 4. Performance Optimization
- [ ] Optimize images (use WebP format)
- [ ] Enable compression (Gzip/Brotli)
- [ ] Configure caching headers
- [ ] Test Core Web Vitals

### 5. Security
- [ ] Enable HTTPS
- [ ] Configure CSP headers
- [ ] Set up security headers
- [ ] Configure CORS if needed

## 📊 Post-Deployment Tasks

### 1. Set Up Analytics

**Google Analytics 4**:
Add to `index.html` before `</head>`:
```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### 2. Set Up Google Search Console

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Add your property
3. Verify ownership
4. Submit sitemap: `https://yourdomain.com/sitemap.xml`

### 3. Create Sitemap

Create `public/sitemap.xml`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yourdomain.com/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://yourdomain.com/services/emergency</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <!-- Add all your pages -->
</urlset>
```

### 4. Create robots.txt

Create `public/robots.txt`:
```
User-agent: *
Allow: /
Sitemap: https://yourdomain.com/sitemap.xml
```

### 5. Set Up Form Handling

The quote form currently logs to console. You'll need to:

1. **Option A: Use a form service** (Formspree, Netlify Forms, etc.)
2. **Option B: Set up a backend API** (Node.js, PHP, etc.)
3. **Option C: Use email service** (EmailJS, SendGrid, etc.)

**Example with EmailJS**:

1. Install EmailJS:
```bash
npm install @emailjs/browser
```

2. Update `QuoteModal.jsx`:
```javascript
import emailjs from '@emailjs/browser'

const onSubmit = async (data) => {
  try {
    await emailjs.send(
      'YOUR_SERVICE_ID',
      'YOUR_TEMPLATE_ID',
      data,
      'YOUR_PUBLIC_KEY'
    )
    setStep('success')
  } catch (error) {
    console.error('Error:', error)
  }
}
```

## 🔍 SEO Enhancements

### 1. Google My Business
- Claim your business listing
- Add photos
- Encourage reviews
- Post updates regularly

### 2. Local SEO
- Add business to local directories
- Get listed on Yelp, HomeStars, etc.
- Build local citations
- Get backlinks from local sites

### 3. Schema Markup
Already implemented! The site includes:
- LocalBusiness schema
- Service schema
- FAQ schema
- Breadcrumb schema

### 4. Social Media
Update Open Graph images in `public/` folder:
- `og-image.jpg` (1200x630px)
- `twitter-image.jpg` (1200x600px)

## 📱 Testing

Before going live, test:

1. **Lighthouse Audit**:
```bash
npm run build
npm run preview
# Then run Lighthouse in Chrome DevTools
```

2. **Mobile Responsiveness**:
- Test on real devices
- Use Chrome DevTools device emulation
- Test on different screen sizes

3. **Cross-Browser Testing**:
- Chrome
- Firefox
- Safari
- Edge

4. **Accessibility**:
- Use WAVE browser extension
- Test with screen reader
- Check keyboard navigation

## 🔄 Continuous Deployment

### GitHub Actions (for Vercel/Netlify)

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## 🆘 Troubleshooting

### Issue: 404 on page refresh
**Solution**: Configure your hosting for SPA routing (see platform-specific guides above)

### Issue: Slow load times
**Solution**: 
- Enable compression
- Optimize images
- Use CDN
- Enable caching

### Issue: Forms not working
**Solution**: Set up backend form handling (see Form Handling section)

## 📞 Support

For deployment assistance:
- Check hosting provider documentation
- Review Vite deployment guide: https://vitejs.dev/guide/static-deploy.html
- Contact your hosting support

---

Good luck with your deployment! 🚀


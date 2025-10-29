# Quick Start Guide - Mr. Rooter Plumbing Edmonton

Get your website up and running in 5 minutes!

## ⚡ Quick Setup

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open browser to http://localhost:3000
```

That's it! Your website is now running locally.

## 🎯 First Steps

### 1. Update Contact Information (5 minutes)

Search and replace these values across the project:

**Phone Number**: `780-429-3600`
- Files to update:
  - `src/components/layout/Header.jsx`
  - `src/components/layout/Footer.jsx`
  - `src/components/common/CTABanner.jsx`
  - `src/pages/ContactPage.jsx`
  - All service pages in `src/pages/services/`

**Email**: `info@mrrooteredmonton.ca`
- Files to update:
  - `src/components/layout/Footer.jsx`
  - `src/pages/ContactPage.jsx`

**Business Address**: Update in `src/components/layout/Footer.jsx`

### 2. Customize Content (10 minutes)

**Homepage Hero**:
Edit `src/components/home/HeroSection.jsx`:
- Main headline
- Subheadline
- Trust indicators
- Stats

**About Page**:
Edit `src/pages/AboutPage.jsx`:
- Company story
- Team information
- Values

**Service Areas**:
Edit `src/pages/ServiceAreasPage.jsx`:
- Add/remove neighborhoods
- Update service area map

### 3. Add Your Branding (Optional)

**Logo**:
1. Add your logo to `public/logo.png`
2. Update `src/components/layout/Header.jsx` to use your logo

**Favicon**:
1. Replace `public/favicon.ico` with your favicon
2. Update `index.html` if needed

**Colors** (if different from brief):
Edit `tailwind.config.js` to change the color palette

## 📝 Common Customizations

### Change Service Offerings

Edit `src/components/home/ServicesGrid.jsx`:

<augment_code_snippet path="src/components/home/ServicesGrid.jsx" mode="EXCERPT">
````javascript
const services = [
  {
    icon: AlertCircle,
    title: 'Emergency Plumbing',
    description: 'Your service description here',
    link: '/services/emergency'
  },
  // Add or modify services
]
````
</augment_code_snippet>

### Update Reviews

Edit `src/pages/ReviewsPage.jsx`:

<augment_code_snippet path="src/pages/ReviewsPage.jsx" mode="EXCERPT">
````javascript
const reviews = [
  {
    name: 'Customer Name',
    location: 'Location',
    rating: 5,
    text: 'Review text here',
    // ...
  }
]
````
</augment_code_snippet>

### Modify FAQ

Edit `src/components/home/FAQSection.jsx`:

<augment_code_snippet path="src/components/home/FAQSection.jsx" mode="EXCERPT">
````javascript
const faqs = [
  {
    question: 'Your question?',
    answer: 'Your answer here.'
  }
]
````
</augment_code_snippet>

## 🚀 Build for Production

```bash
# Build the project
npm run build

# Preview production build locally
npm run preview
```

The production files will be in the `dist/` folder.

## 📱 Test on Mobile

While the dev server is running:

1. Find your local IP address:
   - Windows: `ipconfig`
   - Mac/Linux: `ifconfig`

2. On your phone, visit: `http://YOUR_IP:3000`

## 🔧 Troubleshooting

### Port 3000 already in use?

Edit `vite.config.js`:
```javascript
export default defineConfig({
  server: {
    port: 3001, // Change to any available port
  },
  // ...
})
```

### Styles not loading?

1. Stop the dev server (Ctrl+C)
2. Delete `node_modules` folder
3. Run `npm install` again
4. Run `npm run dev`

### Dark mode not working?

Check your browser's system theme settings. The site automatically detects your system preference.

## 📚 Next Steps

1. ✅ Customize content and contact info
2. ✅ Test all pages and forms
3. ✅ Add your real reviews and testimonials
4. ✅ Set up form handling (see DEPLOYMENT.md)
5. ✅ Deploy to production (see DEPLOYMENT.md)
6. ✅ Set up Google Analytics
7. ✅ Submit to Google Search Console

## 🎨 Design System Reference

### Colors
- **Primary Blue**: `text-primary-600` or `bg-primary-600`
- **Accent Red**: `text-accent-600` or `bg-accent-600`
- **Dark**: `text-slate-900` or `bg-slate-900`
- **Light**: `text-slate-50` or `bg-slate-50`

### Buttons
- Primary: `btn-primary`
- Accent: `btn-accent`
- Ghost: `btn-ghost`

### Cards
- Glass effect: `glass-card`
- Premium: `premium-card`

### Sections
- Container: `section-container`

## 📞 Need Help?

- Check `README.md` for full documentation
- Check `DEPLOYMENT.md` for deployment guides
- Review component files for inline comments

## 🎯 Performance Tips

1. **Optimize Images**: Use WebP format, compress images
2. **Lazy Load**: Images below the fold are already lazy-loaded
3. **Code Splitting**: Already implemented with React.lazy()
4. **Caching**: Configure on your hosting platform

## ✅ Pre-Launch Checklist

- [ ] Updated all contact information
- [ ] Customized homepage content
- [ ] Added real customer reviews
- [ ] Updated service areas
- [ ] Tested all forms
- [ ] Checked mobile responsiveness
- [ ] Tested in multiple browsers
- [ ] Set up form submission handling
- [ ] Added Google Analytics
- [ ] Created sitemap.xml
- [ ] Configured robots.txt
- [ ] Tested page load speed
- [ ] Verified all links work
- [ ] Checked for spelling/grammar
- [ ] Set up SSL certificate (HTTPS)

---

**You're ready to launch!** 🎉

For detailed deployment instructions, see `DEPLOYMENT.md`.


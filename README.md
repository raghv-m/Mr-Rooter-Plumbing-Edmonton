# Mr. Rooter Plumbing Edmonton - Premium Website

A conversion-optimized, SEO-dominant website for Mr. Rooter Plumbing of Edmonton built with modern web technologies.

## 🚀 Tech Stack

- **Framework**: Vite 6 + React 18
- **Styling**: Tailwind CSS 3.4 with custom design system
- **Animations**: Framer Motion 11
- **Routing**: React Router v6
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **SEO**: Dynamic meta tags, Schema.org, Open Graph, Twitter Cards

## 🎨 Design System

### Colors
- **Primary**: #1E40AF (Premium Trust Blue)
- **Accent**: #DC2626 (Urgency Red)
- **Slate**: #0F172A to #F8FAFC (Midnight Slate)
- **Gold**: #F59E0B (Highlights)

### Typography
- **Display**: Sora (headings)
- **Body**: Inter (content)
- **Mono**: JetBrains Mono (phone numbers, code)

### Premium Features
- Glassmorphism effects
- Neumorphism cards
- Gradient overlays
- Smooth animations
- Dark mode support

## 📁 Project Structure

```
src/
├── components/
│   ├── common/          # Reusable components (CTABanner, LoadingSpinner)
│   ├── home/            # Homepage sections (Hero, Services, Reviews, etc.)
│   ├── layout/          # Layout components (Header, Footer, Layout)
│   ├── modals/          # Modal components (QuoteModal)
│   ├── seo/             # SEO components
│   └── templates/       # Page templates (ServicePageTemplate)
├── data/
│   └── schemas.js       # Schema.org structured data
├── pages/
│   ├── services/        # Service pages (Emergency, DrainCleaning, etc.)
│   ├── AboutPage.jsx
│   ├── BlogPage.jsx
│   ├── ContactPage.jsx
│   ├── HomePage.jsx
│   ├── ReviewsPage.jsx
│   └── ServiceAreasPage.jsx
├── App.jsx              # Main app with routing
├── main.jsx             # Entry point
└── index.css            # Global styles and custom classes
```

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## 📄 Pages

### Homepage
- Hero section with trust indicators
- Services grid (6 core services)
- Why Choose Us section
- Service area map
- Work gallery
- Reviews carousel
- FAQ accordion
- Multiple CTAs

### Service Pages
- Emergency Plumbing
- Drain Cleaning
- Water Heater Repair & Installation
- Frozen Pipe Repair
- Sewer Line Repair

### Additional Pages
- About Us
- Service Areas
- Customer Reviews
- Contact
- Blog

## 🎯 Key Features

### Conversion Optimization
- Multi-step quote form with validation
- Floating mobile CTA button
- Strategic CTA placement throughout
- Trust badges and social proof
- Urgency indicators

### SEO Excellence
- Dynamic meta tags
- Schema.org structured data (LocalBusiness, Service, FAQ, Breadcrumb)
- Open Graph tags
- Twitter Cards
- Semantic HTML
- Optimized URLs

### Performance
- Code splitting with lazy loading
- Optimized images
- Minimal bundle size
- Fast page transitions
- Core Web Vitals optimized

### Accessibility
- WCAG 2.1 AA compliance
- Keyboard navigation
- Screen reader support
- Reduced motion support
- High contrast ratios

### Dark Mode
- System preference detection
- localStorage persistence
- Smooth transitions
- Optimized for both themes

## 🔧 Customization

### Update Contact Information
Edit the phone number and email in:
- `src/components/layout/Header.jsx`
- `src/components/layout/Footer.jsx`
- `src/components/common/CTABanner.jsx`
- `src/pages/ContactPage.jsx`

### Modify Services
Update service data in:
- `src/pages/services/*.jsx` files
- `src/components/home/ServicesGrid.jsx`

### Change Colors
Edit `tailwind.config.js` to update the color palette.

### Update SEO
Modify meta tags and schemas in:
- `src/components/seo/SEO.jsx`
- `src/data/schemas.js`

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-optimized interactions
- Mobile menu with smooth animations

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📊 Performance Targets

- Lighthouse Score: 95+
- LCP (Largest Contentful Paint): < 1.8s
- FID (First Input Delay): < 80ms
- CLS (Cumulative Layout Shift): < 0.05

## 🔒 Security

- Form validation with Zod
- XSS protection
- HTTPS recommended for production
- Environment variables for sensitive data

## 📝 License

Copyright © 2024 Mr. Rooter Plumbing of Edmonton. All rights reserved.

## 🤝 Support

For questions or support, contact:
- Phone: 780-429-3600
- Email: info@mrrooteredmonton.ca

---

Built with ❤️ for Edmonton homeowners


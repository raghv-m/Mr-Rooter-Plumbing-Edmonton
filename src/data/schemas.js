// Schema.org structured data for SEO

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Plumber",
  "name": "Mr. Rooter Plumbing of Edmonton",
  "image": "https://mrrooteredmonton.ca/logo.png",
  "@id": "https://mrrooteredmonton.ca",
  "url": "https://mrrooteredmonton.ca",
  "telephone": "+17804293600",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Edmonton",
    "addressLocality": "Edmonton",
    "addressRegion": "AB",
    "postalCode": "T5J 0H3",
    "addressCountry": "CA"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "53.5461",
    "longitude": "-113.4938"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
    ],
    "opens": "00:00",
    "closes": "23:59"
  },
  "sameAs": [
    "https://www.facebook.com/MrRooterEdmonton",
    "https://www.instagram.com/mrrooteredmonton",
    "https://www.linkedin.com/company/mr-rooter-edmonton"
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "347",
    "bestRating": "5",
    "worstRating": "1"
  }
}

export const serviceSchema = (serviceName, description) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": serviceName,
  "provider": {
    "@type": "Plumber",
    "name": "Mr. Rooter Plumbing of Edmonton"
  },
  "areaServed": {
    "@type": "City",
    "name": "Edmonton",
    "@id": "https://en.wikipedia.org/wiki/Edmonton"
  },
  "description": description,
  "availableChannel": {
    "@type": "ServiceChannel",
    "servicePhone": {
      "@type": "ContactPoint",
      "telephone": "+17804293600",
      "contactType": "customer service",
      "availableLanguage": "English",
      "areaServed": "CA"
    }
  }
})

export const faqSchema = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
})

export const breadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url
  }))
})


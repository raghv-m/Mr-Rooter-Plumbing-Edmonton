import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SEO = ({ 
  title, 
  description, 
  keywords,
  ogImage = '/og-image.jpg',
  schema,
  canonical
}) => {
  const location = useLocation()
  const baseUrl = 'https://mrrooteredmonton.ca'
  const fullUrl = canonical || `${baseUrl}${location.pathname}`
  
  useEffect(() => {
    // Update title
    document.title = title
    
    // Update meta tags
    updateMetaTag('description', description)
    updateMetaTag('keywords', keywords)
    
    // Canonical URL
    updateLinkTag('canonical', fullUrl)
    
    // Open Graph
    updateMetaTag('og:type', 'website', 'property')
    updateMetaTag('og:site_name', 'Mr. Rooter Plumbing of Edmonton', 'property')
    updateMetaTag('og:title', title, 'property')
    updateMetaTag('og:description', description, 'property')
    updateMetaTag('og:image', `${baseUrl}${ogImage}`, 'property')
    updateMetaTag('og:url', fullUrl, 'property')
    updateMetaTag('og:locale', 'en_CA', 'property')
    
    // Twitter Cards
    updateMetaTag('twitter:card', 'summary_large_image', 'name')
    updateMetaTag('twitter:title', title, 'name')
    updateMetaTag('twitter:description', description, 'name')
    updateMetaTag('twitter:image', `${baseUrl}${ogImage}`, 'name')
    
    // Schema.org JSON-LD
    if (schema) {
      updateSchema(schema)
    }
  }, [title, description, keywords, ogImage, fullUrl, schema])
  
  return null
}

// Helper functions
const updateMetaTag = (name, content, attribute = 'name') => {
  if (!content) return
  
  let element = document.querySelector(`meta[${attribute}="${name}"]`)
  
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, name)
    document.head.appendChild(element)
  }
  
  element.setAttribute('content', content)
}

const updateLinkTag = (rel, href) => {
  let element = document.querySelector(`link[rel="${rel}"]`)
  
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  
  element.setAttribute('href', href)
}

const updateSchema = (schema) => {
  // Remove existing schema
  const existing = document.querySelector('script[type="application/ld+json"]')
  if (existing) {
    existing.remove()
  }
  
  // Add new schema
  const script = document.createElement('script')
  script.type = 'application/ld+json'
  script.text = JSON.stringify(schema)
  document.head.appendChild(script)
}

export default SEO


import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Star } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const services = [
    { name: 'Emergency Plumbing', path: '/emergency-plumber-edmonton' },
    { name: 'Drain Cleaning', path: '/drain-cleaning-edmonton' },
    { name: 'Water Heater Repair', path: '/water-heater-repair-edmonton' },
    { name: 'Frozen Pipe Repair', path: '/frozen-pipe-repair-edmonton' },
    { name: 'Sewer Line Repair', path: '/sewer-line-repair-edmonton' },
  ]

  const serviceAreas = [
    'Edmonton Central',
    'Edmonton North',
    'Edmonton South',
    'St. Albert',
    'Sherwood Park',
    'Leduc',
  ]

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-display font-bold text-xl">MR</span>
              </div>
              <div>
                <div className="font-display font-bold text-lg text-white">
                  Mr. Rooter Plumbing
                </div>
                <div className="text-xs text-slate-400">
                  Edmonton's Trusted Plumber
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-gold-500 text-gold-500" />
              ))}
              <span className="ml-2 text-sm font-semibold text-white">4.8/5</span>
            </div>
            
            <p className="text-sm text-slate-400 mb-6">
              Edmonton's most trusted 24/7 emergency plumbing service. Flat-rate pricing, no overtime charges, and our Done Right Promise guarantee.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/MrRooterEdmonton" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="https://www.instagram.com/mrrooteredmonton" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://www.linkedin.com/company/mr-rooter-edmonton" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-bold text-white text-lg mb-6">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link 
                    to={service.path}
                    className="text-sm text-slate-400 hover:text-primary-400 transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="font-display font-bold text-white text-lg mb-6">Service Areas</h3>
            <ul className="space-y-3">
              {serviceAreas.map((area, index) => (
                <li key={index}>
                  <Link 
                    to="/service-areas-edmonton"
                    className="text-sm text-slate-400 hover:text-primary-400 transition-colors"
                  >
                    {area}
                  </Link>
                </li>
              ))}
            </ul>
            <Link 
              to="/service-areas-edmonton"
              className="inline-block mt-4 text-sm text-primary-400 hover:text-primary-300 font-semibold transition-colors"
            >
              View All Areas →
            </Link>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-bold text-white text-lg mb-6">Contact Us</h3>
            <div className="space-y-4">
              <a 
                href="tel:+17804293600"
                className="flex items-start space-x-3 text-sm text-slate-400 hover:text-primary-400 transition-colors group"
              >
                <Phone className="w-5 h-5 mt-0.5 flex-shrink-0 group-hover:text-accent-500" />
                <div>
                  <div className="font-mono font-semibold text-white">780-429-3600</div>
                  <div className="text-xs">24/7 Emergency Service</div>
                </div>
              </a>

              <a 
                href="mailto:info@mrrooteredmonton.ca"
                className="flex items-start space-x-3 text-sm text-slate-400 hover:text-primary-400 transition-colors"
              >
                <Mail className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <div>info@mrrooteredmonton.ca</div>
              </a>

              <div className="flex items-start space-x-3 text-sm text-slate-400">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <div>
                  Serving Edmonton & Surrounding Areas<br />
                  Alberta, Canada
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="mt-6 space-y-2">
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-slate-800 rounded-lg">
                <span className="text-xs font-semibold text-gold-500">BBB A+</span>
              </div>
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-slate-800 rounded-lg ml-2">
                <span className="text-xs font-semibold text-primary-400">Licensed & Insured</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-slate-400">
              © {currentYear} Mr. Rooter Plumbing of Edmonton. All rights reserved.
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-400">
              <Link to="/privacy-policy" className="hover:text-primary-400 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-of-service" className="hover:text-primary-400 transition-colors">
                Terms of Service
              </Link>
              <Link to="/sitemap" className="hover:text-primary-400 transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer


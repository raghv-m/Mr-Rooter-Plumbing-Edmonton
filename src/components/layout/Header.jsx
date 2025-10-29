import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Phone, Menu, X, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location])

  const services = [
    { name: '24/7 Emergency Plumbing', path: '/emergency-plumber-edmonton' },
    { name: 'Drain Cleaning', path: '/drain-cleaning-edmonton' },
    { name: 'Water Heater Repair', path: '/water-heater-repair-edmonton' },
    { name: 'Frozen Pipe Repair', path: '/frozen-pipe-repair-edmonton' },
    { name: 'Sewer Line Repair', path: '/sewer-line-repair-edmonton' },
  ]

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-lg' 
          : 'bg-white dark:bg-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-display font-bold text-xl">MR</span>
            </div>
            <div className="hidden sm:block">
              <div className="font-display font-bold text-lg text-slate-900 dark:text-white">
                Mr. Rooter Plumbing
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                Edmonton's Trusted Plumber
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link 
              to="/" 
              className="text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
            >
              Home
            </Link>
            
            {/* Services Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button className="flex items-center space-x-1 text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors">
                <span>Services</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              
              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-xl shadow-premium-lg border border-slate-200 dark:border-slate-700 overflow-hidden"
                  >
                    {services.map((service, index) => (
                      <Link
                        key={index}
                        to={service.path}
                        className="block px-4 py-3 text-sm text-slate-700 dark:text-slate-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                      >
                        {service.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link 
              to="/service-areas-edmonton" 
              className="text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
            >
              Service Areas
            </Link>
            <Link 
              to="/reviews-testimonials" 
              className="text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
            >
              Reviews
            </Link>
            <Link 
              to="/about-mr-rooter-edmonton" 
              className="text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
            >
              About
            </Link>
            <Link 
              to="/contact" 
              className="text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* CTA Button */}
          <a 
            href="tel:+17804293600" 
            className="hidden lg:flex items-center space-x-2 btn-accent animate-pulse-ring"
          >
            <Phone className="w-5 h-5" />
            <span className="font-mono font-semibold">780-429-3600</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800"
          >
            <nav className="px-4 py-4 space-y-2">
              <Link 
                to="/" 
                className="block px-4 py-3 text-slate-700 dark:text-slate-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
              >
                Home
              </Link>
              
              <div className="space-y-1">
                <div className="px-4 py-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
                  Services
                </div>
                {services.map((service, index) => (
                  <Link
                    key={index}
                    to={service.path}
                    className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
                  >
                    {service.name}
                  </Link>
                ))}
              </div>

              <Link 
                to="/service-areas-edmonton" 
                className="block px-4 py-3 text-slate-700 dark:text-slate-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
              >
                Service Areas
              </Link>
              <Link 
                to="/reviews-testimonials" 
                className="block px-4 py-3 text-slate-700 dark:text-slate-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
              >
                Reviews
              </Link>
              <Link 
                to="/about-mr-rooter-edmonton" 
                className="block px-4 py-3 text-slate-700 dark:text-slate-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
              >
                About
              </Link>
              <Link 
                to="/contact" 
                className="block px-4 py-3 text-slate-700 dark:text-slate-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
              >
                Contact
              </Link>

              <a 
                href="tel:+17804293600" 
                className="flex items-center justify-center space-x-2 btn-accent w-full mt-4"
              >
                <Phone className="w-5 h-5" />
                <span className="font-mono font-semibold">Call: 780-429-3600</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Mobile CTA */}
      <a 
        href="tel:+17804293600"
        className="lg:hidden fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-r from-accent-600 to-accent-700 rounded-full shadow-lift flex items-center justify-center animate-pulse-ring"
        aria-label="Call now"
      >
        <Phone className="w-6 h-6 text-white" />
      </a>
    </header>
  )
}

export default Header


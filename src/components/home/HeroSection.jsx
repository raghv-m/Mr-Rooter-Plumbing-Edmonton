import { motion } from 'framer-motion'
import { Phone, ArrowRight, Star, Shield, Clock, Award, CheckCircle } from 'lucide-react'
import { useState } from 'react'
import QuoteModal from '../modals/QuoteModal'

const HeroSection = () => {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false)

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Enhanced Trust Bar with Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-6 mb-8"
          >
            <div className="flex items-center space-x-1 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-gold-500 text-gold-500" />
              ))}
              <span className="ml-2 text-white font-semibold">4.8/5 from 347+ Reviews</span>
            </div>
            <div className="flex items-center space-x-4 text-white">
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Award className="w-5 h-5 text-gold-500" />
                <span className="text-sm font-bold">BBB A+ Rated</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Shield className="w-5 h-5 text-gold-500" />
                <span className="text-sm font-bold">Licensed & Insured</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Clock className="w-5 h-5 text-gold-500" />
                <span className="text-sm font-bold">24/7 Emergency</span>
              </div>
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-display font-bold text-4xl sm:text-5xl lg:text-7xl text-white mb-6 leading-tight"
          >
            Edmonton's Most Trusted
            <br />
            <span className="bg-gradient-to-r from-primary-400 to-primary-200 bg-clip-text text-transparent">
              24/7 Emergency Plumber
            </span>
          </motion.h1>

          {/* Enhanced Subheading with Intro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-8 max-w-4xl mx-auto"
          >
            <p className="text-xl sm:text-2xl text-white font-semibold mb-4">
              Fast, Reliable Plumbing Service When You Need It Most
            </p>
            <p className="text-lg text-slate-300 mb-6">
              From burst pipes to water heater failures, Edmonton homeowners trust Mr. Rooter for honest pricing,
              expert service, and guaranteed satisfaction. We arrive in 60-90 minutes and fix it right the first time.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-slate-200">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="font-semibold">Flat-Rate Pricing</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="font-semibold">No Overtime Charges</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="font-semibold">Done Right Promise™</span>
              </div>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <a
              href="tel:+17804293600"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-accent-600 to-accent-700 rounded-xl shadow-lift hover:shadow-premium-lg transition-all duration-300 transform hover:-translate-y-1 animate-pulse-ring"
            >
              <Phone className="w-6 h-6" />
              <span className="font-mono">Call Now: 780-429-3600</span>
            </a>

            <button
              onClick={() => setIsQuoteModalOpen(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl shadow-lift hover:shadow-premium-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              <span>Get Free Quote</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            <div className="glass-card p-6">
              <div className="text-3xl font-bold text-white mb-2">60-90 min</div>
              <div className="text-slate-300">Average Response Time</div>
            </div>
            <div className="glass-card p-6">
              <div className="text-3xl font-bold text-white mb-2">500+</div>
              <div className="text-slate-300">Happy Edmonton Homes</div>
            </div>
            <div className="glass-card p-6">
              <div className="text-3xl font-bold text-white mb-2">100%</div>
              <div className="text-slate-300">Satisfaction Guaranteed</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Quote Modal */}
      <QuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
    </section>
  )
}

export default HeroSection


import { motion } from 'framer-motion'
import { Phone, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import QuoteModal from '../modals/QuoteModal'

const CTABanner = () => {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false)

  return (
    <>
      <section className="relative py-20 overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-6"
          >
            Emergency Plumber Needed in Edmonton?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto"
          >
            We're available 24/7 with fast response times across the city. No overtime charges, ever.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="tel:+17804293600"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-accent-600 to-accent-700 rounded-xl shadow-lift hover:shadow-premium-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              <Phone className="w-6 h-6" />
              <span className="font-mono">780-429-3600</span>
            </a>

            <button
              onClick={() => setIsQuoteModalOpen(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-4 text-lg font-bold text-primary-700 bg-white rounded-xl shadow-lift hover:shadow-premium-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              <span>Get Free Quote</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      <QuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
    </>
  )
}

export default CTABanner


import { motion } from 'framer-motion'
import { Phone, CheckCircle, ArrowRight, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import QuoteModal from '../modals/QuoteModal'
import CTABanner from '../common/CTABanner'

const ServicePageTemplate = ({ data }) => {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false)
  const [openFaqIndex, setOpenFaqIndex] = useState(0)

  const Icon = data.icon

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center space-x-4 mb-6"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
                <Icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-primary-300 font-semibold">Professional Service</div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-6 leading-tight"
            >
              {data.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-slate-300 mb-8"
            >
              {data.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="tel:+17804293600"
                className="inline-flex items-center justify-center space-x-3 px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-accent-600 to-accent-700 rounded-xl shadow-lift hover:shadow-premium-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                <Phone className="w-6 h-6" />
                <span className="font-mono">Call: 780-429-3600</span>
              </a>

              <button
                onClick={() => setIsQuoteModalOpen(true)}
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 text-lg font-bold text-primary-700 bg-white rounded-xl shadow-lift hover:shadow-premium-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                <span>Get Free Quote</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="section-container bg-white dark:bg-slate-950">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="font-display font-bold text-3xl text-slate-900 dark:text-white mb-6">
              Professional Service You Can Trust
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
              {data.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 dark:text-slate-300">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sticky Sidebar */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="premium-card p-8">
              <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-4">
                Get Started Today
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                Call us now or request a free quote online
              </p>
              <a
                href="tel:+17804293600"
                className="w-full btn-accent mb-4"
              >
                <Phone className="w-5 h-5 mr-2" />
                <span className="font-mono">780-429-3600</span>
              </a>
              <button
                onClick={() => setIsQuoteModalOpen(true)}
                className="w-full btn-ghost"
              >
                Get Free Quote
              </button>
              <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                <div className="text-sm text-slate-500 dark:text-slate-400 mb-2">Starting at</div>
                <div className="font-display font-bold text-3xl text-primary-600 dark:text-primary-400 mb-2">
                  {data.pricing.starting}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {data.pricing.note}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-container bg-slate-50 dark:bg-slate-900">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-4">
            Our Process
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Simple, transparent, and designed for your peace of mind
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {data.process.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-start space-x-6 mb-8 last:mb-0"
            >
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl flex items-center justify-center text-white font-display font-bold text-xl">
                {index + 1}
              </div>
              <div className="flex-grow">
                <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-container bg-white dark:bg-slate-950">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {data.faqs.map((faq, index) => (
            <div key={index} className="premium-card overflow-hidden">
              <button
                onClick={() => setOpenFaqIndex(openFaqIndex === index ? -1 : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <span className="font-display font-semibold text-lg text-slate-900 dark:text-white pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0 transition-transform duration-300 ${
                    openFaqIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <motion.div
                initial={false}
                animate={{
                  height: openFaqIndex === index ? 'auto' : 0,
                  opacity: openFaqIndex === index ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-5 text-slate-600 dark:text-slate-400 leading-relaxed">
                  {faq.answer}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner />

      {/* Quote Modal */}
      <QuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
    </div>
  )
}

export default ServicePageTemplate


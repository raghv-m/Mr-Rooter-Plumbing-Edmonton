import { motion } from 'framer-motion'
import { MapPin, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const ServiceAreaMap = () => {
  const areas = [
    { name: 'Edmonton Central', coverage: '100%' },
    { name: 'Edmonton North', coverage: '100%' },
    { name: 'Edmonton South', coverage: '100%' },
    { name: 'Edmonton East', coverage: '100%' },
    { name: 'Edmonton West', coverage: '100%' },
    { name: 'St. Albert', coverage: '100%' },
    { name: 'Sherwood Park', coverage: '100%' },
    { name: 'Leduc', coverage: '100%' },
    { name: 'Spruce Grove', coverage: '100%' },
    { name: 'Fort Saskatchewan', coverage: '100%' },
  ]

  return (
    <section className="section-container bg-slate-50 dark:bg-slate-900">
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-slate-900 dark:text-white mb-4"
        >
          Proud to Serve Edmonton & Surrounding Communities
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
        >
          Fast, reliable plumbing service across the greater Edmonton area
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative h-96 bg-gradient-to-br from-primary-100 to-primary-50 dark:from-primary-900/20 dark:to-primary-800/10 rounded-2xl overflow-hidden shadow-premium"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-primary-600 dark:text-primary-400 mx-auto mb-4" />
              <p className="text-slate-600 dark:text-slate-400 font-semibold">
                Interactive Map Coming Soon
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-500 mt-2">
                Serving all of Edmonton & surrounding areas
              </p>
            </div>
          </div>
        </motion.div>

        {/* Service Areas List */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {areas.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex items-center space-x-3 p-4 bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                </div>
                <div className="flex-grow">
                  <div className="font-semibold text-slate-900 dark:text-white">{area.name}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{area.coverage} Coverage</div>
                </div>
              </motion.div>
            ))}
          </div>

          <Link
            to="/service-areas-edmonton"
            className="inline-flex items-center space-x-2 mt-8 text-primary-600 dark:text-primary-400 font-semibold hover:text-primary-700 dark:hover:text-primary-300 transition-colors group"
          >
            <span>View All Service Areas</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default ServiceAreaMap


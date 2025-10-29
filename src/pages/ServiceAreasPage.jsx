import { motion } from 'framer-motion'
import SEO from '../components/seo/SEO'
import { MapPin, CheckCircle } from 'lucide-react'
import CTABanner from '../components/common/CTABanner'

const ServiceAreasPage = () => {
  const areas = [
    { name: 'Edmonton Central', neighborhoods: ['Downtown', 'Oliver', 'Garneau', 'Strathcona', 'Riverdale'] },
    { name: 'Edmonton North', neighborhoods: ['Castle Downs', 'Northgate', 'Kensington', 'Griesbach', 'Lago Lindo'] },
    { name: 'Edmonton South', neighborhoods: ['Mill Woods', 'Ellerslie', 'Summerside', 'Windermere', 'Terwillegar'] },
    { name: 'Edmonton East', neighborhoods: ['Clareview', 'Hermitage', 'Hollick-Kenyon', 'Matt Berry', 'Pilot Sound'] },
    { name: 'Edmonton West', neighborhoods: ['West Edmonton', 'Jasper Park', 'Glenwood', 'Meadowlark', 'Britannia'] },
    { name: 'St. Albert', neighborhoods: ['Erin Ridge', 'Lacombe Park', 'Deer Ridge', 'Riverside', 'Akinsdale'] },
    { name: 'Sherwood Park', neighborhoods: ['Broadmoor', 'Wes Broadmoor', 'Lakeland Ridge', 'Summerwood', 'Ordze'] },
    { name: 'Leduc', neighborhoods: ['Heritage Hills', 'Corinthia Park', 'Southfork', 'Alexandra', 'Willow Park'] },
    { name: 'Spruce Grove', neighborhoods: ['Harvest Ridge', 'Westpointe', 'Woodhaven', 'Hilldowns', 'Brookwood'] },
    { name: 'Fort Saskatchewan', neighborhoods: ['Southfort', 'Westpark', 'Southridge', 'Northwest', 'Downtown'] }
  ]

  return (
    <>
      <SEO
        title="Plumbing Services Across Edmonton & Surrounding Areas | Mr. Rooter"
        description="Mr. Rooter Plumbing serves all of Edmonton and surrounding areas including St. Albert, Sherwood Park, Leduc, and more. Find your area."
        keywords="plumber near me, edmonton plumber, st albert plumber, sherwood park plumber"
      />

      <div className="min-h-screen">
        {/* Hero */}
        <section className="relative py-20 bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-6 text-center"
            >
              Serving Edmonton & Surrounding Areas
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-slate-300 text-center max-w-3xl mx-auto"
            >
              Fast, reliable plumbing service across the greater Edmonton region
            </motion.p>
          </div>
        </section>

        {/* Service Areas Grid */}
        <section className="section-container bg-white dark:bg-slate-950">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-4">
              Areas We Serve
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              We proudly serve the following communities with 24/7 emergency plumbing service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {areas.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="premium-card p-6"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                    {area.name}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {area.neighborhoods.map((neighborhood, idx) => (
                    <li key={idx} className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
                      <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0" />
                      <span>{neighborhood}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <div className="premium-card p-8 max-w-2xl mx-auto">
              <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white mb-4">
                Don't See Your Area?
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                We may still serve your location! Give us a call at{' '}
                <a href="tel:+17804293600" className="font-mono font-semibold text-primary-600 dark:text-primary-400">
                  780-429-3600
                </a>{' '}
                and we'll let you know if we can help.
              </p>
            </div>
          </motion.div>
        </section>

        <CTABanner />
      </div>
    </>
  )
}

export default ServiceAreasPage


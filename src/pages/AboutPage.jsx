import { motion } from 'framer-motion'
import SEO from '../components/seo/SEO'
import { Shield, Award, Users, Heart } from 'lucide-react'
import CTABanner from '../components/common/CTABanner'

const AboutPage = () => {
  const values = [
    { icon: Shield, title: 'Integrity', description: 'Honest pricing and transparent communication in every interaction.' },
    { icon: Award, title: 'Excellence', description: 'Commitment to the highest standards of workmanship and service.' },
    { icon: Users, title: 'Community', description: 'Proud to serve and support the Edmonton community.' },
    { icon: Heart, title: 'Care', description: 'We treat every home like it\'s our own.' }
  ]

  return (
    <>
      <SEO
        title="About Mr. Rooter Plumbing of Edmonton - Your Trusted Team"
        description="Learn about Mr. Rooter Plumbing of Edmonton. Family-owned, locally operated, and committed to excellence in plumbing service since 2008."
        keywords="about mr rooter edmonton, best plumber edmonton, local plumber"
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
              About Mr. Rooter Plumbing of Edmonton
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-slate-300 text-center max-w-3xl mx-auto"
            >
              Your trusted plumbing partner since 2008
            </motion.p>
          </div>
        </section>

        {/* Story */}
        <section className="section-container bg-white dark:bg-slate-950">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display font-bold text-3xl text-slate-900 dark:text-white mb-6">Our Story</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                Mr. Rooter Plumbing of Edmonton has been serving the greater Edmonton area since 2008. What started as a small, family-owned business has grown into one of Edmonton's most trusted plumbing companies, but we've never forgotten our roots.
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                We built our reputation on three simple principles: show up on time, do the job right, and treat every customer with respect. These values guide everything we do, from emergency repairs at 2 AM to planned installations.
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Today, we're proud to serve thousands of Edmonton homeowners and businesses with the same commitment to excellence that we started with. Our team of licensed, experienced plumbers is available 24/7 because we know plumbing emergencies don't wait for business hours.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-container bg-slate-50 dark:bg-slate-900">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-4">
              Our Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-2">
                  {value.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="section-container bg-white dark:bg-slate-950">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-4">
              Meet Your Edmonton Plumbing Team
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Our licensed, experienced technicians are the heart of our business
            </p>
          </div>

          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
              Every member of our team is fully licensed, background-checked, and continuously trained on the latest plumbing technologies and techniques. We don't just hire plumbers - we hire people who care about doing excellent work and treating customers right.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="font-display font-bold text-4xl text-primary-600 dark:text-primary-400 mb-2">15+</div>
                <div className="text-slate-600 dark:text-slate-400">Years Experience</div>
              </div>
              <div>
                <div className="font-display font-bold text-4xl text-primary-600 dark:text-primary-400 mb-2">100%</div>
                <div className="text-slate-600 dark:text-slate-400">Licensed & Insured</div>
              </div>
              <div>
                <div className="font-display font-bold text-4xl text-primary-600 dark:text-primary-400 mb-2">24/7</div>
                <div className="text-slate-600 dark:text-slate-400">Always Available</div>
              </div>
              <div>
                <div className="font-display font-bold text-4xl text-primary-600 dark:text-primary-400 mb-2">500+</div>
                <div className="text-slate-600 dark:text-slate-400">Happy Customers</div>
              </div>
            </div>
          </div>
        </section>

        <CTABanner />
      </div>
    </>
  )
}

export default AboutPage


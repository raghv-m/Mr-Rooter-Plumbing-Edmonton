import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { AlertCircle, Droplets, Flame, Snowflake, Wrench, Home, ArrowRight, CheckCircle } from 'lucide-react'

const ServicesGrid = () => {
  const services = [
    {
      icon: AlertCircle,
      title: 'Emergency Plumbing',
      description: 'Burst pipe? Flooding? We\'re available 24/7/365 with no overtime charges. Fast response across Edmonton.',
      features: ['60-90 min response', 'No overtime fees', 'Available 24/7'],
      path: '/emergency-plumber-edmonton',
      color: 'from-accent-500 to-accent-600',
      bgColor: 'bg-accent-50 dark:bg-accent-900/10'
    },
    {
      icon: Droplets,
      title: 'Drain Cleaning',
      description: 'Professional hydro jetting and snaking to clear even the toughest clogs in sinks, toilets, and main lines.',
      features: ['Hydro jetting', 'Camera inspection', 'Same-day service'],
      path: '/drain-cleaning-edmonton',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/10'
    },
    {
      icon: Flame,
      title: 'Water Heater Service',
      description: 'Expert repair, replacement, and installation of tank and tankless water heater systems.',
      features: ['Tank & tankless', 'Energy efficient', 'Same-day repairs'],
      path: '/water-heater-repair-edmonton',
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/10'
    },
    {
      icon: Snowflake,
      title: 'Frozen Pipe Repair',
      description: 'Emergency thawing and repair to prevent burst pipes during Edmonton\'s harsh winters.',
      features: ['Safe thawing', 'Burst pipe repair', 'Prevention tips'],
      path: '/frozen-pipe-repair-edmonton',
      color: 'from-cyan-500 to-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/10'
    },
    {
      icon: Wrench,
      title: 'Sewer Line Repair',
      description: 'Camera inspection and trenchless repair for Edmonton sewer lines. Minimal disruption to your property.',
      features: ['Camera inspection', 'Trenchless repair', 'Root removal'],
      path: '/sewer-line-repair-edmonton',
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/10'
    },
    {
      icon: Home,
      title: 'General Plumbing',
      description: 'Faucets, toilets, fixtures, and more - we fix it all with upfront, flat-rate pricing.',
      features: ['Flat-rate pricing', 'All repairs', 'Quality guaranteed'],
      path: '/contact',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/10'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  }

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
          Edmonton Plumbing Services You Can Trust
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
        >
          From emergency repairs to routine maintenance, we handle all your plumbing needs with expertise and care.
        </motion.p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {services.map((service, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ y: -8 }}
            className="premium-card p-8 group overflow-hidden relative"
          >
            {/* Colored accent bar */}
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.color}`}></div>

            {/* Icon with colored background */}
            <div className={`w-16 h-16 ${service.bgColor} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
              <service.icon className={`w-8 h-8 bg-gradient-to-br ${service.color} bg-clip-text text-transparent`} style={{ WebkitTextFillColor: 'transparent', WebkitBackgroundClip: 'text' }} />
            </div>

            <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white mb-3">
              {service.title}
            </h3>

            <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
              {service.description}
            </p>

            {/* Feature bullets */}
            <ul className="space-y-2 mb-6">
              {service.features.map((feature, idx) => (
                <li key={idx} className="flex items-center space-x-2 text-sm text-slate-700 dark:text-slate-300">
                  <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <Link
              to={service.path}
              className={`inline-flex items-center space-x-2 font-semibold bg-gradient-to-r ${service.color} bg-clip-text text-transparent hover:opacity-80 transition-opacity group`}
            >
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" style={{ color: 'currentColor', WebkitTextFillColor: 'currentColor' }} />
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default ServicesGrid


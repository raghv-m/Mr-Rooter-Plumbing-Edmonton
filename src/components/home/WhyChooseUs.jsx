import { motion } from 'framer-motion'
import { DollarSign, Clock, CheckCircle, Shield, Users, Award } from 'lucide-react'

const WhyChooseUs = () => {
  const benefits = [
    {
      icon: DollarSign,
      title: 'Transparent Flat-Rate Pricing',
      description: 'No hidden fees, no surprises. You\'ll know the exact cost before we start work.',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Clock,
      title: 'True 24/7 Emergency Service',
      description: 'Available every day, all day. No overtime charges - ever.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: CheckCircle,
      title: 'Done Right Promise',
      description: 'If we don\'t fix it right, we\'ll make it right. That\'s our guarantee.',
      color: 'from-primary-500 to-primary-600'
    },
    {
      icon: Shield,
      title: 'Licensed & Insured',
      description: 'Fully licensed, bonded, and insured for your complete protection and peace of mind.',
      color: 'from-gold-500 to-gold-600'
    },
    {
      icon: Users,
      title: 'Expert Technicians',
      description: 'Our team has decades of combined experience serving Edmonton homeowners.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Award,
      title: 'BBB A+ Rated',
      description: 'Recognized for excellence in service quality and customer satisfaction.',
      color: 'from-accent-500 to-accent-600'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <section className="section-container bg-white dark:bg-slate-950">
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-slate-900 dark:text-white mb-4"
        >
          Why Edmonton Homeowners Choose Mr. Rooter
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
        >
          We're not just another plumbing company. We're your trusted partner for all plumbing needs.
        </motion.p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {benefits.map((benefit, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary-100 to-primary-50 dark:from-primary-900/20 dark:to-primary-800/10 rounded-2xl transform group-hover:scale-105 transition-transform duration-300"></div>
            
            <div className="relative p-8">
              <div className={`w-14 h-14 bg-gradient-to-br ${benefit.color} rounded-xl flex items-center justify-center mb-6 shadow-lg`}>
                <benefit.icon className="w-7 h-7 text-white" />
              </div>

              <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-3">
                {benefit.title}
              </h3>

              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
      >
        <div className="text-center">
          <div className="font-display font-bold text-4xl lg:text-5xl gradient-text mb-2">15+</div>
          <div className="text-slate-600 dark:text-slate-400">Years Serving Edmonton</div>
        </div>
        <div className="text-center">
          <div className="font-display font-bold text-4xl lg:text-5xl gradient-text mb-2">500+</div>
          <div className="text-slate-600 dark:text-slate-400">Happy Customers</div>
        </div>
        <div className="text-center">
          <div className="font-display font-bold text-4xl lg:text-5xl gradient-text mb-2">24/7</div>
          <div className="text-slate-600 dark:text-slate-400">Emergency Service</div>
        </div>
        <div className="text-center">
          <div className="font-display font-bold text-4xl lg:text-5xl gradient-text mb-2">4.8★</div>
          <div className="text-slate-600 dark:text-slate-400">Average Rating</div>
        </div>
      </motion.div>
    </section>
  )
}

export default WhyChooseUs


import { motion } from 'framer-motion'
import { Shield, CheckCircle, Clock, DollarSign, ThumbsUp } from 'lucide-react'

const GuaranteeSection = () => {
  const guarantees = [
    {
      icon: Shield,
      title: 'Done Right Promise™',
      description: 'If it\'s not done right, we\'ll make it right - guaranteed. Your satisfaction is our top priority.'
    },
    {
      icon: DollarSign,
      title: 'Upfront Flat-Rate Pricing',
      description: 'Know the cost before we start. No hidden fees, no surprises, no overtime charges - ever.'
    },
    {
      icon: Clock,
      title: 'On-Time Guarantee',
      description: 'We arrive when promised or your service call is free. We respect your time as much as you do.'
    },
    {
      icon: ThumbsUp,
      title: '100% Satisfaction Guaranteed',
      description: 'Not happy? We\'ll work until you are. That\'s our commitment to every Edmonton customer.'
    }
  ]

  return (
    <section className="section-container bg-gradient-to-br from-primary-900 via-primary-800 to-slate-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-gold-500 rounded-full mb-6"
          >
            <Shield className="w-10 h-10 text-white" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-4"
          >
            Our Guarantee to You
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-slate-200 max-w-3xl mx-auto"
          >
            We stand behind our work with industry-leading guarantees that protect you and your home
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {guarantees.map((guarantee, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center mx-auto mb-4">
                <guarantee.icon className="w-8 h-8 text-gold-400" />
              </div>
              <h3 className="font-display font-bold text-xl mb-3">
                {guarantee.title}
              </h3>
              <p className="text-slate-300 leading-relaxed">
                {guarantee.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Additional Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 pt-12 border-t border-white/10"
        >
          <div className="flex flex-wrap items-center justify-center gap-8 text-center">
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-6 h-6 text-green-400" />
              <span className="font-semibold">Licensed & Insured</span>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-6 h-6 text-green-400" />
              <span className="font-semibold">BBB A+ Rated</span>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-6 h-6 text-green-400" />
              <span className="font-semibold">Background Checked</span>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-6 h-6 text-green-400" />
              <span className="font-semibold">Locally Owned</span>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-6 h-6 text-green-400" />
              <span className="font-semibold">15+ Years Experience</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default GuaranteeSection


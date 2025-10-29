import { motion } from 'framer-motion'
import SEO from '../components/seo/SEO'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'

const contactSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  email: z.string().email('Valid email is required'),
  service: z.string().min(1, 'Please select a service'),
  message: z.string().optional(),
  bestTime: z.array(z.string()).optional()
})

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false)

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(contactSchema)
  })

  const onSubmit = (data) => {
    console.log('Contact form:', data)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      reset()
    }, 5000)
  }

  return (
    <>
      <SEO
        title="Contact Mr. Rooter Plumbing Edmonton | Get a Free Quote"
        description="Contact Mr. Rooter Plumbing of Edmonton. Call 780-429-3600 for 24/7 emergency service or request a free quote online."
        keywords="contact plumber edmonton, plumbing quote edmonton, emergency plumber contact"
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
              Get in Touch
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-slate-300 text-center max-w-3xl mx-auto"
            >
              We're here to help 24/7. Call us now or fill out the form below.
            </motion.p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="section-container bg-white dark:bg-slate-950">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="font-display font-bold text-3xl text-slate-900 dark:text-white mb-8">
                Contact Information
              </h2>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-white mb-1">
                      Phone
                    </h3>
                    <a href="tel:+17804293600" className="text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                      <span className="font-mono font-semibold text-xl">780-429-3600</span>
                    </a>
                    <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">24/7 Emergency Service</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-white mb-1">
                      Email
                    </h3>
                    <a href="mailto:info@mrrooteredmonton.ca" className="text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                      info@mrrooteredmonton.ca
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-white mb-1">
                      Service Area
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400">
                      Serving Edmonton & Surrounding Areas<br />
                      Alberta, Canada
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-white mb-1">
                      Hours
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400">
                      24 Hours a Day, 7 Days a Week<br />
                      <span className="text-primary-600 dark:text-primary-400 font-semibold">Always Available</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="font-display font-bold text-3xl text-slate-900 dark:text-white mb-8">
                Send Us a Message
              </h2>

              {!submitted ? (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        {...register('firstName')}
                        className="w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-lg focus:border-primary-600 dark:focus:border-primary-400 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                      />
                      {errors.firstName && <p className="mt-1 text-sm text-accent-600">{errors.firstName.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        {...register('lastName')}
                        className="w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-lg focus:border-primary-600 dark:focus:border-primary-400 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                      />
                      {errors.lastName && <p className="mt-1 text-sm text-accent-600">{errors.lastName.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        {...register('phone')}
                        className="w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-lg focus:border-primary-600 dark:focus:border-primary-400 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                      />
                      {errors.phone && <p className="mt-1 text-sm text-accent-600">{errors.phone.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        {...register('email')}
                        className="w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-lg focus:border-primary-600 dark:focus:border-primary-400 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                      />
                      {errors.email && <p className="mt-1 text-sm text-accent-600">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      What service do you need? *
                    </label>
                    <select
                      {...register('service')}
                      className="w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-lg focus:border-primary-600 dark:focus:border-primary-400 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                    >
                      <option value="">Select a service</option>
                      <option value="emergency">Emergency Plumbing</option>
                      <option value="drain">Drain Cleaning</option>
                      <option value="water-heater">Water Heater</option>
                      <option value="frozen-pipes">Frozen Pipes</option>
                      <option value="sewer">Sewer Repair</option>
                      <option value="general">General Inquiry</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.service && <p className="mt-1 text-sm text-accent-600">{errors.service.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      Tell us more (optional)
                    </label>
                    <textarea
                      {...register('message')}
                      rows={4}
                      className="w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-lg focus:border-primary-600 dark:focus:border-primary-400 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                    />
                  </div>

                  <button type="submit" className="w-full btn-primary">
                    Schedule My Service
                  </button>

                  <p className="text-center text-sm text-slate-500 dark:text-slate-400">
                    Or call us now at{' '}
                    <a href="tel:+17804293600" className="font-mono font-semibold text-primary-600 dark:text-primary-400">
                      780-429-3600
                    </a>
                  </p>
                </form>
              ) : (
                <div className="premium-card p-8 text-center">
                  <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white mb-2">
                    Thank You!
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    We've received your message and will contact you shortly.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default ContactPage


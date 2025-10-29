import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const quoteSchema = z.object({
  issue: z.string().min(1, 'Please select an issue'),
  urgency: z.string().min(1, 'Please select when you need service'),
  postalCode: z.string().min(6, 'Please enter a valid postal code'),
  fullName: z.string().min(2, 'Please enter your full name'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  email: z.string().email('Please enter a valid email').optional().or(z.literal('')),
  bestTime: z.string().optional(),
})

const QuoteModal = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch
  } = useForm({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      issue: '',
      urgency: '',
      postalCode: '',
      fullName: '',
      phone: '',
      email: '',
      bestTime: 'anytime'
    }
  })

  const onSubmit = (data) => {
    console.log('Quote request:', data)
    setSubmitted(true)
    setTimeout(() => {
      handleClose()
    }, 3000)
  }

  const handleClose = () => {
    onClose()
    setTimeout(() => {
      setStep(1)
      setSubmitted(false)
      reset()
    }, 300)
  }

  const issues = [
    'Clogged Drain or Toilet',
    'Leaking Pipe or Faucet',
    'No Hot Water / Water Heater Problem',
    'Frozen Pipes',
    'Sewer Backup or Smell',
    'Other Emergency'
  ]

  const urgencies = [
    { value: 'emergency', label: 'Right Now - Emergency (24/7 available)' },
    { value: 'today', label: 'Today (8 AM - 8 PM)' },
    { value: 'this-week', label: 'This Week (Next available)' },
    { value: 'schedule', label: 'Schedule Later (Plan ahead)' }
  ]

  const bestTimes = [
    { value: 'morning', label: 'Morning (8AM-12PM)' },
    { value: 'afternoon', label: 'Afternoon (12PM-5PM)' },
    { value: 'evening', label: 'Evening (5PM-8PM)' },
    { value: 'anytime', label: 'Anytime' }
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-premium-lg max-h-[90vh] overflow-y-auto"
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 z-10 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>

            {!submitted ? (
              <div className="p-8">
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mb-2">
                  Get Your Free Quote
                </h2>
                <p className="text-slate-600 dark:text-slate-400 mb-8">
                  Fill out the form below and we'll get back to you right away
                </p>

                {/* Progress Bar */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                      Step {step} of 4
                    </span>
                    <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
                      {Math.round((step / 4) * 100)}%
                    </span>
                  </div>
                  <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(step / 4) * 100}%` }}
                      transition={{ duration: 0.3 }}
                      className="h-full bg-gradient-to-r from-primary-600 to-primary-700"
                    />
                  </div>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Step 1: Issue */}
                  {step === 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <label className="block font-semibold text-slate-900 dark:text-white mb-4">
                        What plumbing issue are you facing?
                      </label>
                      <div className="space-y-2">
                        {issues.map((issue) => (
                          <label
                            key={issue}
                            className="flex items-center p-4 border-2 border-slate-200 dark:border-slate-700 rounded-lg cursor-pointer hover:border-primary-600 dark:hover:border-primary-400 transition-colors"
                          >
                            <input
                              type="radio"
                              value={issue}
                              {...register('issue')}
                              className="w-4 h-4 text-primary-600 focus:ring-primary-600"
                            />
                            <span className="ml-3 text-slate-700 dark:text-slate-300">{issue}</span>
                          </label>
                        ))}
                      </div>
                      {errors.issue && (
                        <p className="mt-2 text-sm text-accent-600">{errors.issue.message}</p>
                      )}
                      <button
                        type="button"
                        onClick={() => watch('issue') && setStep(2)}
                        disabled={!watch('issue')}
                        className="mt-6 w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Next Step
                      </button>
                    </motion.div>
                  )}

                  {/* Step 2: Urgency */}
                  {step === 2 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <label className="block font-semibold text-slate-900 dark:text-white mb-4">
                        When do you need service?
                      </label>
                      <div className="space-y-2">
                        {urgencies.map((urgency) => (
                          <label
                            key={urgency.value}
                            className="flex items-center p-4 border-2 border-slate-200 dark:border-slate-700 rounded-lg cursor-pointer hover:border-primary-600 dark:hover:border-primary-400 transition-colors"
                          >
                            <input
                              type="radio"
                              value={urgency.value}
                              {...register('urgency')}
                              className="w-4 h-4 text-primary-600 focus:ring-primary-600"
                            />
                            <span className="ml-3 text-slate-700 dark:text-slate-300">{urgency.label}</span>
                          </label>
                        ))}
                      </div>
                      {errors.urgency && (
                        <p className="mt-2 text-sm text-accent-600">{errors.urgency.message}</p>
                      )}
                      <div className="mt-6 flex gap-4">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="flex-1 btn-ghost"
                        >
                          Back
                        </button>
                        <button
                          type="button"
                          onClick={() => watch('urgency') && setStep(3)}
                          disabled={!watch('urgency')}
                          className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Next Step
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Location */}
                  {step === 3 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <label className="block font-semibold text-slate-900 dark:text-white mb-4">
                        Where are you located?
                      </label>
                      <input
                        type="text"
                        placeholder="Edmonton Postal Code (e.g., T5J 0H3)"
                        {...register('postalCode')}
                        className="w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-lg focus:border-primary-600 dark:focus:border-primary-400 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                      />
                      {errors.postalCode && (
                        <p className="mt-2 text-sm text-accent-600">{errors.postalCode.message}</p>
                      )}
                      <div className="mt-6 flex gap-4">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="flex-1 btn-ghost"
                        >
                          Back
                        </button>
                        <button
                          type="button"
                          onClick={() => watch('postalCode') && setStep(4)}
                          disabled={!watch('postalCode')}
                          className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Next Step
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 4: Contact Info */}
                  {step === 4 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block font-semibold text-slate-900 dark:text-white mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          placeholder="John Smith"
                          {...register('fullName')}
                          className="w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-lg focus:border-primary-600 dark:focus:border-primary-400 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-sm text-accent-600">{errors.fullName.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-900 dark:text-white mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          placeholder="780-123-4567"
                          {...register('phone')}
                          className="w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-lg focus:border-primary-600 dark:focus:border-primary-400 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-sm text-accent-600">{errors.phone.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-900 dark:text-white mb-2">
                          Email Address (Optional)
                        </label>
                        <input
                          type="email"
                          placeholder="john@example.com"
                          {...register('email')}
                          className="w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-lg focus:border-primary-600 dark:focus:border-primary-400 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                        />
                        {errors.email && (
                          <p className="mt-1 text-sm text-accent-600">{errors.email.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-900 dark:text-white mb-2">
                          Best time to reach you?
                        </label>
                        <select
                          {...register('bestTime')}
                          className="w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-lg focus:border-primary-600 dark:focus:border-primary-400 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                        >
                          {bestTimes.map((time) => (
                            <option key={time.value} value={time.value}>
                              {time.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        By clicking submit, you agree to be contacted by Mr. Rooter Edmonton. We respect your privacy and never share your information.
                      </p>

                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className="flex-1 btn-ghost"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          className="flex-1 btn-primary"
                        >
                          Get My Free Quote Now
                        </button>
                      </div>
                    </motion.div>
                  )}
                </form>
              </div>
            ) : (
              <div className="p-8 text-center">
                <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white mb-4">
                  Thank You!
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  We've received your quote request and will contact you shortly.
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-500">
                  Need immediate assistance? Call us at{' '}
                  <a href="tel:+17804293600" className="font-mono font-semibold text-primary-600 dark:text-primary-400">
                    780-429-3600
                  </a>
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default QuoteModal


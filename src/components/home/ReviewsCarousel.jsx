import { motion } from 'framer-motion'
import { Star, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

const ReviewsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const reviews = [
    {
      name: 'Sarah M.',
      location: 'Mill Woods',
      rating: 5,
      text: 'Fast, professional, and honest pricing. They fixed our burst pipe in under 2 hours on a Sunday evening with no extra charges. Highly recommend!',
      date: '2 weeks ago'
    },
    {
      name: 'John D.',
      location: 'Riverbend',
      rating: 5,
      text: 'Best plumber in Edmonton! They replaced our water heater and the technician explained everything clearly. Fair pricing and excellent work.',
      date: '1 month ago'
    },
    {
      name: 'Lisa K.',
      location: 'Sherwood Park',
      rating: 5,
      text: 'Called them for a clogged drain emergency. They arrived within an hour and had it cleared quickly. Very professional and courteous service.',
      date: '3 weeks ago'
    },
    {
      name: 'Mike R.',
      location: 'St. Albert',
      rating: 5,
      text: 'Excellent service from start to finish. Upfront pricing, no hidden fees, and they cleaned up after themselves. Will definitely use again!',
      date: '1 week ago'
    },
    {
      name: 'Jennifer T.',
      location: 'Downtown Edmonton',
      rating: 5,
      text: 'Had a plumbing emergency at 2 AM. They answered immediately and had someone here within 90 minutes. Saved us from major water damage!',
      date: '2 months ago'
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [reviews.length])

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
          What Edmonton Homeowners Are Saying
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
        >
          Don't just take our word for it - hear from our satisfied customers
        </motion.p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="relative h-80 overflow-hidden">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 100 }}
              animate={{
                opacity: index === currentIndex ? 1 : 0,
                x: index === currentIndex ? 0 : index < currentIndex ? -100 : 100,
                display: index === currentIndex ? 'block' : 'none'
              }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <div className="premium-card p-8 md:p-12 h-full flex flex-col justify-center">
                <div className="flex items-center space-x-1 mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-gold-500 text-gold-500" />
                  ))}
                </div>

                <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 mb-6 leading-relaxed italic">
                  "{review.text}"
                </p>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-display font-bold text-slate-900 dark:text-white">
                      {review.name}
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">
                      {review.location}
                    </div>
                  </div>
                  <div className="text-sm text-slate-400">
                    {review.date}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dots Navigation */}
        <div className="flex items-center justify-center space-x-2 mt-8">
          {reviews.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-primary-600 w-8'
                  : 'bg-slate-300 dark:bg-slate-700'
              }`}
              aria-label={`Go to review ${index + 1}`}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            to="/reviews-testimonials"
            className="inline-flex items-center space-x-2 text-primary-600 dark:text-primary-400 font-semibold hover:text-primary-700 dark:hover:text-primary-300 transition-colors group"
          >
            <span>Read All Reviews</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default ReviewsCarousel


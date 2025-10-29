import { motion } from 'framer-motion'
import SEO from '../components/seo/SEO'
import { Star } from 'lucide-react'
import CTABanner from '../components/common/CTABanner'

const ReviewsPage = () => {
  const reviews = [
    { name: 'Sarah M.', location: 'Mill Woods', rating: 5, text: 'Fast, professional, and honest pricing. They fixed our burst pipe in under 2 hours on a Sunday evening with no extra charges. Highly recommend!', date: '2 weeks ago', service: 'Emergency Plumbing' },
    { name: 'John D.', location: 'Riverbend', rating: 5, text: 'Best plumber in Edmonton! They replaced our water heater and the technician explained everything clearly. Fair pricing and excellent work.', date: '1 month ago', service: 'Water Heater Replacement' },
    { name: 'Lisa K.', location: 'Sherwood Park', rating: 5, text: 'Called them for a clogged drain emergency. They arrived within an hour and had it cleared quickly. Very professional and courteous service.', date: '3 weeks ago', service: 'Drain Cleaning' },
    { name: 'Mike R.', location: 'St. Albert', rating: 5, text: 'Excellent service from start to finish. Upfront pricing, no hidden fees, and they cleaned up after themselves. Will definitely use again!', date: '1 week ago', service: 'General Plumbing' },
    { name: 'Jennifer T.', location: 'Downtown Edmonton', rating: 5, text: 'Had a plumbing emergency at 2 AM. They answered immediately and had someone here within 90 minutes. Saved us from major water damage!', date: '2 months ago', service: 'Emergency Plumbing' },
    { name: 'David L.', location: 'Terwillegar', rating: 5, text: 'Professional, knowledgeable, and fair. They diagnosed our sewer line issue with a camera and fixed it the same day. Great experience!', date: '3 weeks ago', service: 'Sewer Repair' },
    { name: 'Amanda P.', location: 'Windermere', rating: 5, text: 'Called for a leaking faucet and they were able to come same day. Technician was friendly, efficient, and the price was very reasonable.', date: '1 month ago', service: 'Faucet Repair' },
    { name: 'Robert H.', location: 'Castle Downs', rating: 5, text: 'We had frozen pipes during the cold snap. They came out quickly, thawed them safely, and gave us tips to prevent it from happening again.', date: '2 months ago', service: 'Frozen Pipes' },
    { name: 'Emily S.', location: 'Summerside', rating: 5, text: 'Fantastic service! They installed our new tankless water heater and it works perfectly. Very professional installation and cleanup.', date: '3 weeks ago', service: 'Water Heater Installation' },
    { name: 'Chris B.', location: 'Leduc', rating: 5, text: 'Highly recommend! They fixed our toilet and shower drain issues quickly. Technician was polite and explained everything he was doing.', date: '1 week ago', service: 'Drain Cleaning' }
  ]

  return (
    <>
      <SEO
        title="Customer Reviews & Testimonials - Mr. Rooter Edmonton"
        description="Read what Edmonton homeowners are saying about Mr. Rooter Plumbing. 4.8/5 stars from 347+ verified reviews."
        keywords="plumber edmonton reviews, mr rooter reviews, best plumber edmonton"
      />

      <div className="min-h-screen">
        {/* Hero */}
        <section className="relative py-20 bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-center space-x-1 mb-6"
            >
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-8 h-8 fill-gold-500 text-gold-500" />
              ))}
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-6"
            >
              Customer Reviews & Testimonials
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-slate-300 max-w-3xl mx-auto mb-8"
            >
              4.8 out of 5 stars from 347+ verified Edmonton customers
            </motion.p>
          </div>
        </section>

        {/* Reviews Grid */}
        <section className="section-container bg-white dark:bg-slate-950">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="premium-card p-6"
              >
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold-500 text-gold-500" />
                  ))}
                </div>
                <p className="text-slate-700 dark:text-slate-300 mb-4 leading-relaxed italic">
                  "{review.text}"
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                  <div>
                    <div className="font-display font-bold text-slate-900 dark:text-white">
                      {review.name}
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">
                      {review.location}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-primary-600 dark:text-primary-400 font-semibold">
                      {review.service}
                    </div>
                    <div className="text-xs text-slate-400">
                      {review.date}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <CTABanner />
      </div>
    </>
  )
}

export default ReviewsPage


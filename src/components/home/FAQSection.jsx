import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0)

  const faqs = [
    {
      question: 'Do you charge extra for evenings or weekends?',
      answer: 'No! We offer true 24/7 service with no overtime charges. Whether you call us at 2 PM or 2 AM, on a Tuesday or Sunday, the price remains the same. We believe emergencies don\'t wait for business hours, and neither should fair pricing.'
    },
    {
      question: 'How quickly can you arrive for an emergency?',
      answer: 'Most emergency calls in Edmonton are answered within 60-90 minutes. We prioritize urgent situations like burst pipes, flooding, or sewage backups. When you call, we\'ll give you an accurate arrival time and keep you updated.'
    },
    {
      question: 'Do you offer flat-rate pricing?',
      answer: 'Yes, we provide upfront, flat-rate quotes before starting any work. You\'ll know exactly what you\'re paying with no hidden fees or surprises. If the job scope changes, we\'ll discuss it with you first and get your approval before proceeding.'
    },
    {
      question: 'Are your technicians licensed and insured?',
      answer: 'Absolutely. All our technicians are fully licensed, bonded, and insured. They undergo continuous training to stay current with the latest plumbing technologies and techniques. Your safety and protection are our top priorities.'
    },
    {
      question: 'What is your Done Right Promise?',
      answer: 'Our Done Right Promise is simple: if we don\'t fix it right, we\'ll make it right at no additional cost to you. We stand behind our work with a satisfaction guarantee because we\'re committed to earning your trust and your business for life.'
    },
    {
      question: 'What areas do you serve?',
      answer: 'We proudly serve all of Edmonton and surrounding areas including St. Albert, Sherwood Park, Leduc, Spruce Grove, and Fort Saskatchewan. If you\'re unsure whether we cover your area, give us a call at 780-429-3600 and we\'ll let you know.'
    },
    {
      question: 'Do you offer financing options?',
      answer: 'Yes, we offer flexible financing options for larger projects like water heater replacements or sewer line repairs. We work with you to find a payment plan that fits your budget. Ask our technician or call our office for details.'
    },
    {
      question: 'Can I get a quote over the phone?',
      answer: 'For simple repairs, we can often provide a ballpark estimate over the phone. However, for accurate pricing, we prefer to send a technician to assess the situation in person. This ensures you get the most accurate quote with no surprises.'
    }
  ]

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
          Frequently Asked Questions
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
        >
          Got questions? We've got answers. Here are the most common questions we receive.
        </motion.p>
      </div>

      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            className="premium-card overflow-hidden"
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
            >
              <span className="font-display font-semibold text-lg text-slate-900 dark:text-white pr-4">
                {faq.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0 transition-transform duration-300 ${
                  openIndex === index ? 'rotate-180' : ''
                }`}
              />
            </button>

            <motion.div
              initial={false}
              animate={{
                height: openIndex === index ? 'auto' : 0,
                opacity: openIndex === index ? 1 : 0
              }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-5 text-slate-600 dark:text-slate-400 leading-relaxed">
                {faq.answer}
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default FAQSection


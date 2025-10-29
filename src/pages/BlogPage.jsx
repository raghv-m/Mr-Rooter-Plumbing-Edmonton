import { motion } from 'framer-motion'
import SEO from '../components/seo/SEO'
import { Calendar, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const BlogPage = () => {
  const posts = [
    {
      title: 'What Counts as a Plumbing Emergency?',
      excerpt: 'Learn when to call for emergency plumbing service and what issues can wait until morning.',
      category: 'Emergency Plumbing',
      date: 'March 15, 2024',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=400&fit=crop'
    },
    {
      title: '5 Signs You Need a New Water Heater',
      excerpt: 'Is your water heater on its last legs? Here are the warning signs that it\'s time for a replacement.',
      category: 'Water Heaters',
      date: 'March 10, 2024',
      readTime: '7 min read',
      image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600&h=400&fit=crop'
    },
    {
      title: 'Hydro Jetting vs Snaking: Which is Better?',
      excerpt: 'Comparing two popular drain cleaning methods to help you understand which is right for your situation.',
      category: 'Drain Cleaning',
      date: 'March 5, 2024',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=600&h=400&fit=crop'
    },
    {
      title: 'How to Prevent Frozen Pipes This Winter',
      excerpt: 'Essential tips for Edmonton homeowners to protect their plumbing during harsh winter weather.',
      category: 'Winter Plumbing',
      date: 'February 28, 2024',
      readTime: '8 min read',
      image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=600&h=400&fit=crop'
    }
  ]

  return (
    <>
      <SEO
        title="Plumbing Tips & Guides for Edmonton Homeowners | Mr. Rooter Blog"
        description="Expert plumbing advice, tips, and guides from Edmonton's trusted plumbers. Learn how to maintain your plumbing and prevent costly repairs."
        keywords="plumbing tips edmonton, plumbing advice, home maintenance"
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
              Plumbing Tips & Guides
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-slate-300 text-center max-w-3xl mx-auto"
            >
              Expert advice from Edmonton's most trusted plumbers
            </motion.p>
          </div>
        </section>

        {/* Blog Posts */}
        <section className="section-container bg-white dark:bg-slate-950">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.map((post, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="premium-card overflow-hidden group cursor-pointer"
              >
                <div className="relative h-64 overflow-hidden bg-slate-200 dark:bg-slate-800">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block px-3 py-1 bg-primary-600 text-white text-sm font-semibold rounded-lg">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-400 mb-3">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h2 className="font-display font-bold text-2xl text-slate-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    {post.excerpt}
                  </p>

                  <button className="inline-flex items-center space-x-2 text-primary-600 dark:text-primary-400 font-semibold hover:text-primary-700 dark:hover:text-primary-300 transition-colors group">
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              More blog posts coming soon! Check back regularly for new plumbing tips and guides.
            </p>
          </motion.div>
        </section>
      </div>
    </>
  )
}

export default BlogPage


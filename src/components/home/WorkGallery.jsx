import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const WorkGallery = () => {
  const projects = [
    {
      title: 'Emergency Pipe Repair',
      location: 'Riverbend, Edmonton',
      time: '2 Hours',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=400&fit=crop'
    },
    {
      title: 'Water Heater Installation',
      location: 'Mill Woods, Edmonton',
      time: '4 Hours',
      image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600&h=400&fit=crop'
    },
    {
      title: 'Main Line Drain Cleaning',
      location: 'Sherwood Park',
      time: '3 Hours',
      image: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=600&h=400&fit=crop'
    },
    {
      title: 'Bathroom Plumbing Upgrade',
      location: 'St. Albert',
      time: '1 Day',
      image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600&h=400&fit=crop'
    },
    {
      title: 'Sewer Line Replacement',
      location: 'Downtown Edmonton',
      time: '2 Days',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=400&fit=crop'
    },
    {
      title: 'Frozen Pipe Thawing',
      location: 'Leduc',
      time: '1.5 Hours',
      image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600&h=400&fit=crop'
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
          Real Results from Real Edmonton Homes
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
        >
          See the quality workmanship that has made us Edmonton's most trusted plumber
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            className="premium-card overflow-hidden group cursor-pointer"
          >
            <div className="relative h-64 overflow-hidden bg-slate-200 dark:bg-slate-800">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="font-display font-bold text-xl mb-2">{project.title}</h3>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-300">{project.location}</span>
                  <span className="text-primary-400 font-semibold">{project.time}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-center mt-12"
      >
        <button className="inline-flex items-center space-x-2 text-primary-600 dark:text-primary-400 font-semibold hover:text-primary-700 dark:hover:text-primary-300 transition-colors group">
          <span>See More Work</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>
    </section>
  )
}

export default WorkGallery


import SEO from '../../components/seo/SEO'
import { serviceSchema } from '../../data/schemas'
import ServicePageTemplate from '../../components/templates/ServicePageTemplate'
import { Droplets } from 'lucide-react'

const DrainCleaningPage = () => {
  const serviceData = {
    icon: Droplets,
    title: 'Professional Drain Cleaning Services in Edmonton',
    subtitle: 'Hydro jetting and snaking to clear even the toughest clogs quickly and effectively.',
    description: 'Dealing with slow drains or complete blockages? Our professional drain cleaning services use advanced hydro jetting and snaking techniques to clear clogs in sinks, toilets, showers, and main sewer lines. We don\'t just clear the clog - we clean your pipes thoroughly to prevent future issues.',
    features: [
      'Advanced hydro jetting equipment',
      'Video camera pipe inspection',
      'Main line and branch line cleaning',
      'Environmentally safe methods',
      'Same-day service available',
      'Preventative maintenance plans'
    ],
    process: [
      { title: 'Initial Assessment', description: 'We inspect your drains and identify the cause of the clog.' },
      { title: 'Camera Inspection', description: 'Video inspection to see exactly what\'s blocking your pipes.' },
      { title: 'Professional Cleaning', description: 'Hydro jetting or snaking to completely clear the blockage.' },
      { title: 'Final Verification', description: 'We test to ensure proper flow and drainage.' },
      { title: 'Prevention Tips', description: 'We provide advice to help prevent future clogs.' }
    ],
    pricing: { starting: '$125', note: 'Pricing varies based on severity and location of clog.' },
    faqs: [
      { question: 'What\'s the difference between snaking and hydro jetting?', answer: 'Snaking uses a cable to break through clogs, while hydro jetting uses high-pressure water to completely clean pipe walls. Hydro jetting is more thorough and prevents future buildup.' },
      { question: 'How often should I have my drains cleaned?', answer: 'For preventative maintenance, we recommend annual drain cleaning. If you experience frequent clogs, more frequent service may be needed.' },
      { question: 'Can you clear tree roots from sewer lines?', answer: 'Yes! We use specialized equipment to cut through tree roots and can recommend solutions to prevent regrowth.' }
    ]
  }

  return (
    <>
      <SEO
        title="Drain Cleaning Edmonton | Professional Hydro Jetting | Mr. Rooter"
        description="Professional drain cleaning services in Edmonton. Hydro jetting and snaking for all types of clogs. Same-day service available. Call 780-429-3600."
        keywords="drain cleaning edmonton, hydro jetting, clogged drain, sewer cleaning"
        schema={serviceSchema('Drain Cleaning', serviceData.description)}
      />
      <ServicePageTemplate data={serviceData} />
    </>
  )
}

export default DrainCleaningPage


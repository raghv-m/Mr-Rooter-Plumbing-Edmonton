import SEO from '../../components/seo/SEO'
import { serviceSchema } from '../../data/schemas'
import ServicePageTemplate from '../../components/templates/ServicePageTemplate'
import { AlertCircle } from 'lucide-react'

const EmergencyPage = () => {
  const serviceData = {
    icon: AlertCircle,
    title: '24/7 Emergency Plumber in Edmonton - Fast Response',
    subtitle: 'Burst pipes, flooding, or sewage backup? We\'re here 24/7 with no overtime charges.',
    description: 'When plumbing emergencies strike, every minute counts. Our emergency plumbing team is available around the clock to handle burst pipes, severe leaks, flooding, sewage backups, and other urgent plumbing issues. We arrive fast, diagnose quickly, and fix it right the first time.',
    features: [
      '60-90 minute average response time',
      'No overtime charges - same rate 24/7',
      'Fully stocked service vehicles',
      'Licensed & insured technicians',
      'Upfront flat-rate pricing',
      'Done Right Promise guarantee'
    ],
    process: [
      {
        title: 'Call Us Immediately',
        description: 'Reach us 24/7 at 780-429-3600. We answer every call, every time.'
      },
      {
        title: 'Fast Dispatch',
        description: 'We dispatch the nearest technician to your location right away.'
      },
      {
        title: 'Quick Diagnosis',
        description: 'Our expert assesses the situation and provides a flat-rate quote.'
      },
      {
        title: 'Expert Repair',
        description: 'We fix the problem quickly using professional-grade equipment.'
      },
      {
        title: 'Quality Guarantee',
        description: 'Your satisfaction is guaranteed with our Done Right Promise.'
      }
    ],
    pricing: {
      starting: '$150',
      note: 'Emergency service pricing varies based on the issue. We provide upfront quotes before starting work.'
    },
    faqs: [
      {
        question: 'What qualifies as a plumbing emergency?',
        answer: 'A plumbing emergency is any situation that could cause immediate damage to your property or pose a health risk. This includes burst pipes, severe leaks, flooding, sewage backups, no water supply, or gas leaks. If you\'re unsure, call us and we\'ll help you assess the situation.'
      },
      {
        question: 'How fast can you respond to an emergency?',
        answer: 'Most emergency calls in Edmonton are answered within 60-90 minutes. We prioritize based on severity and proximity. When you call, we\'ll give you an accurate ETA and keep you updated.'
      },
      {
        question: 'Do you really not charge extra for nights and weekends?',
        answer: 'Absolutely! We believe emergencies don\'t wait for business hours, so we don\'t charge overtime. Our rates are the same whether you call us at 2 PM on Tuesday or 2 AM on Sunday.'
      },
      {
        question: 'What should I do while waiting for the plumber?',
        answer: 'If safe to do so, shut off the main water valve to prevent further damage. Move valuables away from the affected area. For sewage backups, avoid contact and keep children and pets away. Our dispatcher will provide specific guidance when you call.'
      }
    ]
  }

  return (
    <>
      <SEO
        title="24/7 Emergency Plumber in Edmonton - Fast Response | Mr. Rooter"
        description="Emergency plumbing services in Edmonton. Available 24/7 with no overtime charges. Fast response for burst pipes, flooding, and sewage backups. Call 780-429-3600 now."
        keywords="emergency plumber edmonton, 24/7 plumber edmonton, burst pipe repair, emergency plumbing service"
        schema={serviceSchema('24/7 Emergency Plumbing', serviceData.description)}
      />
      <ServicePageTemplate data={serviceData} />
    </>
  )
}

export default EmergencyPage


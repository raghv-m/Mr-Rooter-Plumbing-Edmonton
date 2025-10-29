import SEO from '../../components/seo/SEO'
import { serviceSchema } from '../../data/schemas'
import ServicePageTemplate from '../../components/templates/ServicePageTemplate'
import { Snowflake } from 'lucide-react'

const FrozenPipesPage = () => {
  const serviceData = {
    icon: Snowflake,
    title: 'Emergency Frozen Pipe Repair & Thawing - Edmonton',
    subtitle: 'Fast response to prevent burst pipes. Professional thawing and repair services.',
    description: 'Edmonton winters are harsh, and frozen pipes are a serious risk. Our emergency frozen pipe services include safe thawing, burst pipe repair, and preventative solutions to protect your plumbing all winter long.',
    features: [
      'Emergency 24/7 response',
      'Safe thawing techniques',
      'Burst pipe repair',
      'Pipe insulation services',
      'Prevention consultations',
      'Insurance documentation'
    ],
    process: [
      { title: 'Emergency Call', description: 'Call us immediately if you suspect frozen pipes.' },
      { title: 'Rapid Response', description: 'We arrive quickly to assess and locate frozen sections.' },
      { title: 'Safe Thawing', description: 'Professional thawing using specialized equipment.' },
      { title: 'Damage Repair', description: 'If pipes burst, we repair or replace damaged sections.' },
      { title: 'Prevention Plan', description: 'We help you prevent future freezing issues.' }
    ],
    pricing: { starting: '$200', note: 'Emergency frozen pipe service. Pricing varies by severity.' },
    faqs: [
      { question: 'How do I know if my pipes are frozen?', answer: 'Signs include no water flow, frost on exposed pipes, strange odors from drains, or bulging pipes. If you suspect frozen pipes, call us immediately.' },
      { question: 'Can I thaw frozen pipes myself?', answer: 'We don\'t recommend it. Improper thawing can cause pipes to burst. Professional service is safer and more effective.' },
      { question: 'How can I prevent pipes from freezing?', answer: 'Keep your home heated, insulate exposed pipes, let faucets drip during extreme cold, and open cabinet doors to allow warm air circulation.' }
    ]
  }

  return (
    <>
      <SEO
        title="Frozen Pipe Repair Edmonton | Emergency Thawing Service | Mr. Rooter"
        description="Emergency frozen pipe repair and thawing in Edmonton. 24/7 service to prevent burst pipes. Fast response. Call 780-429-3600 now."
        keywords="frozen pipe repair edmonton, burst pipe, pipe thawing, winter plumbing emergency"
        schema={serviceSchema('Frozen Pipe Repair', serviceData.description)}
      />
      <ServicePageTemplate data={serviceData} />
    </>
  )
}

export default FrozenPipesPage


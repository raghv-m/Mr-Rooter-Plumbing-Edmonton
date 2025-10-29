import SEO from '../../components/seo/SEO'
import { serviceSchema } from '../../data/schemas'
import ServicePageTemplate from '../../components/templates/ServicePageTemplate'
import { Wrench } from 'lucide-react'

const SewerRepairPage = () => {
  const serviceData = {
    icon: Wrench,
    title: 'Sewer Line Repair & Replacement - Edmonton Specialists',
    subtitle: 'Camera inspection and trenchless repair for Edmonton sewer lines.',
    description: 'Sewer line problems require expert diagnosis and repair. We use advanced camera inspection to identify issues and offer both traditional and trenchless repair methods to restore your sewer system with minimal disruption.',
    features: [
      'Video camera inspection',
      'Trenchless repair options',
      'Traditional excavation',
      'Root removal services',
      'Line replacement',
      'Preventative maintenance'
    ],
    process: [
      { title: 'Camera Inspection', description: 'We inspect your sewer line with video camera technology.' },
      { title: 'Diagnosis', description: 'Identify the exact location and nature of the problem.' },
      { title: 'Repair Options', description: 'We present trenchless and traditional repair options.' },
      { title: 'Professional Repair', description: 'Expert repair or replacement using the best method.' },
      { title: 'Final Testing', description: 'We verify proper flow and system function.' }
    ],
    pricing: { starting: '$300', note: 'Sewer repair pricing varies widely. Camera inspection quoted separately.' },
    faqs: [
      { question: 'What is trenchless sewer repair?', answer: 'Trenchless repair fixes sewer lines without extensive digging. We insert a new liner or pipe through existing access points, saving your landscaping and reducing costs.' },
      { question: 'How do I know if I have a sewer line problem?', answer: 'Signs include multiple slow drains, sewage odors, gurgling toilets, wet spots in your yard, or sewage backups. Call us for a camera inspection.' },
      { question: 'Does insurance cover sewer line repair?', answer: 'It depends on your policy and the cause of damage. We provide detailed documentation to help with insurance claims.' }
    ]
  }

  return (
    <>
      <SEO
        title="Sewer Line Repair Edmonton | Trenchless Sewer Replacement | Mr. Rooter"
        description="Professional sewer line repair and replacement in Edmonton. Camera inspection and trenchless options. Call 780-429-3600 for expert service."
        keywords="sewer repair edmonton, trenchless sewer repair, sewer line replacement, camera inspection"
        schema={serviceSchema('Sewer Line Repair', serviceData.description)}
      />
      <ServicePageTemplate data={serviceData} />
    </>
  )
}

export default SewerRepairPage


import SEO from '../../components/seo/SEO'
import { serviceSchema } from '../../data/schemas'
import ServicePageTemplate from '../../components/templates/ServicePageTemplate'
import { Flame } from 'lucide-react'

const WaterHeaterPage = () => {
  const serviceData = {
    icon: Flame,
    title: 'Water Heater Repair & Installation - Edmonton Experts',
    subtitle: 'Expert service for tank and tankless water heaters. Fast repairs and professional installations.',
    description: 'No hot water? Leaking tank? Strange noises? Our water heater experts handle all makes and models of tank and tankless systems. From quick repairs to complete replacements, we ensure you have reliable hot water when you need it.',
    features: [
      'Tank and tankless systems',
      'All major brands serviced',
      'Energy-efficient upgrades',
      'Same-day emergency repairs',
      'Professional installation',
      'Warranty on all work'
    ],
    process: [
      { title: 'Diagnosis', description: 'We inspect your water heater and identify the issue.' },
      { title: 'Options Review', description: 'Repair or replace? We explain your options and costs.' },
      { title: 'Expert Service', description: 'Professional repair or installation by certified technicians.' },
      { title: 'Testing', description: 'We test the system to ensure proper operation.' },
      { title: 'Maintenance Tips', description: 'Learn how to extend your water heater\'s lifespan.' }
    ],
    pricing: { starting: '$175', note: 'Repair pricing varies. New installations quoted on-site.' },
    faqs: [
      { question: 'How long do water heaters last?', answer: 'Tank water heaters typically last 8-12 years, while tankless systems can last 15-20 years with proper maintenance.' },
      { question: 'Should I repair or replace my water heater?', answer: 'If your unit is over 10 years old and needs major repairs, replacement is often more cost-effective. We\'ll help you make the best decision.' },
      { question: 'What size water heater do I need?', answer: 'It depends on your household size and hot water usage. We\'ll assess your needs and recommend the right size.' }
    ]
  }

  return (
    <>
      <SEO
        title="Water Heater Repair & Installation Edmonton | Mr. Rooter"
        description="Expert water heater repair and installation in Edmonton. Tank and tankless systems. Same-day emergency service. Call 780-429-3600."
        keywords="water heater repair edmonton, tankless water heater, water heater installation"
        schema={serviceSchema('Water Heater Service', serviceData.description)}
      />
      <ServicePageTemplate data={serviceData} />
    </>
  )
}

export default WaterHeaterPage


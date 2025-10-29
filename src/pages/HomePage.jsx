import { motion } from 'framer-motion'
import SEO from '../components/seo/SEO'
import { localBusinessSchema } from '../data/schemas'
import HeroSection from '../components/home/HeroSection'
import ServicesGrid from '../components/home/ServicesGrid'
import GuaranteeSection from '../components/home/GuaranteeSection'
import WhyChooseUs from '../components/home/WhyChooseUs'
import ServiceAreaMap from '../components/home/ServiceAreaMap'
import WorkGallery from '../components/home/WorkGallery'
import ReviewsCarousel from '../components/home/ReviewsCarousel'
import FAQSection from '../components/home/FAQSection'
import CTABanner from '../components/common/CTABanner'

const HomePage = () => {
  return (
    <>
      <SEO
        title="Edmonton's #1 Rated 24/7 Emergency Plumber | Mr. Rooter Plumbing"
        description="Trusted plumbing services in Edmonton. 24/7 emergency service, flat-rate pricing, no overtime charges. Call 780-429-3600 for fast, reliable plumbing repairs."
        keywords="plumber edmonton, emergency plumber edmonton, 24/7 plumber, drain cleaning edmonton, water heater repair edmonton"
        schema={localBusinessSchema}
      />

      <div className="overflow-hidden">
        <HeroSection />
        <ServicesGrid />
        <GuaranteeSection />
        <WhyChooseUs />
        <ReviewsCarousel />
        <ServiceAreaMap />
        <WorkGallery />
        <FAQSection />
        <CTABanner />
      </div>
    </>
  )
}

export default HomePage


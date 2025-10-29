import { Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import Layout from './components/layout/Layout'
import LoadingSpinner from './components/common/LoadingSpinner'

// Lazy load pages for better performance
const HomePage = lazy(() => import('./pages/HomePage'))
const EmergencyPage = lazy(() => import('./pages/services/EmergencyPage'))
const DrainCleaningPage = lazy(() => import('./pages/services/DrainCleaningPage'))
const WaterHeaterPage = lazy(() => import('./pages/services/WaterHeaterPage'))
const FrozenPipesPage = lazy(() => import('./pages/services/FrozenPipesPage'))
const SewerRepairPage = lazy(() => import('./pages/services/SewerRepairPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ServiceAreasPage = lazy(() => import('./pages/ServiceAreasPage'))
const ReviewsPage = lazy(() => import('./pages/ReviewsPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const BlogPage = lazy(() => import('./pages/BlogPage'))

function App() {
  return (
    <Layout>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/emergency-plumber-edmonton" element={<EmergencyPage />} />
          <Route path="/drain-cleaning-edmonton" element={<DrainCleaningPage />} />
          <Route path="/water-heater-repair-edmonton" element={<WaterHeaterPage />} />
          <Route path="/frozen-pipe-repair-edmonton" element={<FrozenPipesPage />} />
          <Route path="/sewer-line-repair-edmonton" element={<SewerRepairPage />} />
          <Route path="/about-mr-rooter-edmonton" element={<AboutPage />} />
          <Route path="/service-areas-edmonton" element={<ServiceAreasPage />} />
          <Route path="/reviews-testimonials" element={<ReviewsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blog" element={<BlogPage />} />
        </Routes>
      </Suspense>
    </Layout>
  )
}

export default App


import React, { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingCTA from './components/FloatingCTA'

const Home = lazy(() => import('./pages/Home'))
const Services = lazy(() => import('./pages/Services'))
const WebDevelopment = lazy(() => import('./pages/WebDevelopment'))
const DigitalMarketing = lazy(() => import('./pages/DigitalMarketing'))
const SEO = lazy(() => import('./pages/SEO'))
const MetaAds = lazy(() => import('./pages/MetaAds'))
const Portfolio = lazy(() => import('./pages/Portfolio'))
const AboutUs = lazy(() => import('./pages/AboutUs'))
const Contact = lazy(() => import('./pages/Contact'))
const GetQuote = lazy(() => import('./pages/GetQuote'))

function PurpleSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-bg">
      <div className="purple-spinner" />
    </div>
  )
}

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: 'easeIn' } },
}

function PageWrapper({ children }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text font-inter">
      <Navbar />
      <main>
        <AnimatePresence mode="wait">
          <Suspense fallback={<PurpleSpinner />}>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
              <Route path="/services" element={<PageWrapper><Services /></PageWrapper>} />
              <Route path="/services/website-development" element={<PageWrapper><WebDevelopment /></PageWrapper>} />
              <Route path="/services/digital-marketing" element={<PageWrapper><DigitalMarketing /></PageWrapper>} />
              <Route path="/services/seo" element={<PageWrapper><SEO /></PageWrapper>} />
              <Route path="/services/meta-ads" element={<PageWrapper><MetaAds /></PageWrapper>} />
              <Route path="/portfolio" element={<PageWrapper><Portfolio /></PageWrapper>} />
              <Route path="/about" element={<PageWrapper><AboutUs /></PageWrapper>} />
              <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
              <Route path="/get-quote" element={<PageWrapper><GetQuote /></PageWrapper>} />
            </Routes>
          </Suspense>
        </AnimatePresence>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  )
}

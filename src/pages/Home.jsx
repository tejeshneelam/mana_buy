import React, { useRef, useState, useEffect, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Grid } from '@react-three/drei'
import { motion } from 'framer-motion'
import { Monitor, Megaphone, Search, Target, ArrowRight, ChevronDown, Star } from 'lucide-react'
import * as THREE from 'three'
import ParticleCanvas from '../components/ParticleCanvas'
import GlowCard from '../components/GlowCard'
import CounterStat from '../components/CounterStat'

/* ═══════════════════════════════════════════════════════════ */
/*  3D Scene Components                                       */
/* ═══════════════════════════════════════════════════════════ */

function HeroWireframeSphere() {
  const meshRef = useRef()
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.003
      meshRef.current.rotation.x += 0.001
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3
    }
  })
  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[2.2, 1]} />
      <meshStandardMaterial
        wireframe
        color="#7C3AED"
        emissive="#7C3AED"
        emissiveIntensity={0.6}
        transparent
        opacity={0.8}
      />
    </mesh>
  )
}

function OrbitingCube({ radius, speed, offset, size = 0.3 }) {
  const meshRef = useRef()
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed + offset
    if (meshRef.current) {
      meshRef.current.position.x = Math.cos(t) * radius
      meshRef.current.position.y = Math.sin(t * 0.7) * radius * 0.5
      meshRef.current.position.z = Math.sin(t) * radius
      meshRef.current.rotation.x += 0.02
      meshRef.current.rotation.y += 0.015
    }
  })
  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[size, size, size]} />
      <meshStandardMaterial
        color="#A855F7"
        emissive="#A855F7"
        emissiveIntensity={0.5}
        wireframe
      />
    </mesh>
  )
}

function HeroScene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight color="#7C3AED" intensity={2} position={[5, 5, 5]} />
      <pointLight color="#A855F7" intensity={1} position={[-5, -3, 3]} />
      <fog attach="fog" args={['#06060F', 8, 30]} />

      <HeroWireframeSphere />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <OrbitingCube
          key={i}
          radius={3.5 + i * 0.3}
          speed={0.3 + i * 0.08}
          offset={(Math.PI * 2 * i) / 6}
          size={0.2 + Math.random() * 0.15}
        />
      ))}

      <gridHelper args={[40, 40, '#1E1B4B', '#1E1B4B']} position={[0, -3, 0]} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
    </>
  )
}

/* Laptop 3D model built from primitives */
function LaptopBase() {
  const groupRef = useRef()
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.15
    }
  })
  return (
    <group ref={groupRef} position={[0, -0.5, 0]}>
      {/* Base */}
      <mesh position={[0, 0, 0]} rotation={[-0.1, 0, 0]}>
        <boxGeometry args={[3, 0.1, 2]} />
        <meshStandardMaterial color="#1E1B4B" metalness={0.8} roughness={0.3} />
      </mesh>
      {/* Screen back */}
      <mesh position={[0, 1.5, -0.95]} rotation={[0.2, 0, 0]}>
        <boxGeometry args={[3, 2, 0.08]} />
        <meshStandardMaterial color="#0D0D1A" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Screen face */}
      <mesh position={[0, 1.5, -0.9]} rotation={[0.2, 0, 0]}>
        <boxGeometry args={[2.7, 1.7, 0.02]} />
        <meshStandardMaterial
          color="#7C3AED"
          emissive="#7C3AED"
          emissiveIntensity={0.8}
          transparent
          opacity={0.6}
        />
      </mesh>
      {/* Code lines on screen */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <CodeLine key={i} index={i} />
      ))}
    </group>
  )
}

function CodeLine({ index }) {
  const meshRef = useRef()
  const width = 0.5 + Math.random() * 1.5
  const xPos = -1 + Math.random() * 0.5

  useFrame((state) => {
    if (meshRef.current) {
      const baseY = 2.1 - index * 0.22
      const scrollOffset = (state.clock.elapsedTime * 0.3) % 2
      meshRef.current.position.y = baseY + scrollOffset
      meshRef.current.material.opacity = meshRef.current.position.y > 2.3 || meshRef.current.position.y < 0.8 ? 0 : 0.7
    }
  })

  return (
    <mesh ref={meshRef} position={[xPos, 2.1 - index * 0.22, -0.82]} rotation={[0.2, 0, 0]}>
      <boxGeometry args={[width, 0.06, 0.01]} />
      <meshStandardMaterial
        color={index % 2 === 0 ? '#A855F7' : '#DDD6FE'}
        emissive={index % 2 === 0 ? '#A855F7' : '#DDD6FE'}
        emissiveIntensity={0.5}
        transparent
        opacity={0.7}
      />
    </mesh>
  )
}

function FeatureScene({ activeTab }) {
  const colors = ['#7C3AED', '#A855F7', '#DDD6FE', '#6D28D9']
  const currentColor = colors[activeTab] || '#7C3AED'

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight color={currentColor} intensity={2} position={[5, 5, 5]} />
      <pointLight color="#A855F7" intensity={1} position={[-5, -3, 3]} />
      <LaptopBase />
      <OrbitControls enableZoom={false} enablePan={false} />
    </>
  )
}

/* ═══════════════════════════════════════════════════════════ */
/*  Page Sections                                             */
/* ═══════════════════════════════════════════════════════════ */

const services = [
  {
    icon: Monitor,
    title: 'Website Development',
    desc: 'We build responsive websites with design, domain, hosting, security, and maintenance – all in one complete solution.',
    path: '/services/website-development',
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    desc: 'Strategic social media growth, content creation, brand building, and audience engagement.',
    path: '/services/digital-marketing',
  },
  {
    icon: Search,
    title: 'SEO',
    desc: 'Improve rankings, visibility, and traffic with proven SEO strategies.',
    path: '/services/seo',
  },
  {
    icon: Target,
    title: 'Meta Ads',
    desc: 'Powerful Meta ad campaigns that bring qualified leads, real inquiries, and consistent sales.',
    path: '/services/meta-ads',
  },
]

const featureTabs = [
  {
    title: 'Complete Website Solutions',
    desc: 'From domain registration to website maintenance, we provide end-to-end website development services. Get a fully responsive, SEO-optimized website with hosting, SSL security, and ongoing support — all included.',
  },
  {
    title: 'Digital Marketing That Drives Results',
    desc: 'Our data-driven digital marketing strategies help you reach the right audience. From social media management to content creation, we build your brand presence and drive meaningful engagement.',
  },
  {
    title: 'Boost Your Visibility with SEO',
    desc: 'Our comprehensive SEO services cover on-page optimization, technical SEO, link building, and local SEO to improve your search rankings and drive organic traffic to your business.',
  },
  {
    title: 'Meta Ads Results That Drive Sales',
    desc: 'We create and manage high-performing Meta ad campaigns optimized for purchases, lead generation, and WhatsApp leads. Get real, measurable results with our proven ad strategies.',
  },
]

const portfolioCategories = [
  'E-commerce', 'Healthcare', 'Education', 'Restaurant',
  'Real Estate', 'Fashion', 'Photography', 'Startup',
]

const portfolioProjects = portfolioCategories.map((cat, i) => ({
  category: cat,
  name: `${cat} Project ${i + 1}`,
}))

const whyChooseItems = [
  { emoji: '⚡', title: 'Expertise That Matters', desc: 'Skilled in web and marketing across multiple industries.' },
  { emoji: '🔄', title: 'End-to-End Support', desc: 'We assist from planning to post-launch and beyond.' },
  { emoji: '🎯', title: 'Custom Solutions', desc: 'We tailor every project to meet your business goals.' },
  { emoji: '😊', title: 'Happy Clients, Real Results', desc: 'Proven success stories from clients across sectors.' },
  { emoji: '🔍', title: 'Transparent Communication', desc: 'Honest pricing and updates throughout your project.' },
  { emoji: '📈', title: 'Result-Driven Approach', desc: 'Focused on real results: traffic, leads, and growth.' },
]

const testimonials = [
  { initials: 'RK', name: 'Rahul Kumar', business: 'Trendy Threads Fashion', quote: 'ManaBuy transformed our online presence completely. Our e-commerce sales have increased by 200% since the new website launched. The team is incredibly responsive and professional.' },
  { initials: 'PS', name: 'Priya Sharma', business: 'HealthFirst Clinic', quote: 'The website they built for our healthcare practice is stunning. Patient bookings went up significantly. The SEO work has us ranking on page one for all our target keywords.' },
  { initials: 'AJ', name: 'Amit Joshi', business: 'SpiceRoute Restaurant', quote: 'Our restaurant website is beautiful and the online ordering system works flawlessly. ManaBuy really understood our vision and delivered beyond expectations.' },
  { initials: 'NM', name: 'Neha Malhotra', business: 'EduLearn Academy', quote: 'The LMS platform ManaBuy built has revolutionized how we deliver courses. The Meta ads campaign brought us 500+ new student signups in just the first month.' },
  { initials: 'VR', name: 'Vikram Reddy', business: 'LuxeJewels Online', quote: 'ManaBuy delivered a premium jewellery website that perfectly reflects our brand. The attention to detail and the 3D product showcases are absolutely stunning.' },
  { initials: 'SK', name: 'Sneha Kapoor', business: 'TravelWise Bookings', quote: 'Our travel booking platform is incredibly smooth and fast. ManaBuy handled everything from design to deployment. The digital marketing results have been exceptional.' },
]

const marqueeNames = [
  'TrendyThreads', 'HealthFirst', 'SpiceRoute', 'EduLearn',
  'LuxeJewels', 'TravelWise', 'GreenHaven', 'TechNova',
  'UrbanCraft', 'PureGlow', 'SwiftLogix', 'SkylineStudios',
]

/* ═══════════════════════════════════════════════════════════ */
/*  HOME PAGE                                                 */
/* ═══════════════════════════════════════════════════════════ */

export default function Home() {
  const [activeTab, setActiveTab] = useState(0)
  const testimonialRef = useRef(null)

  /* Auto-scroll testimonials */
  useEffect(() => {
    const container = testimonialRef.current
    if (!container) return
    let paused = false
    const interval = setInterval(() => {
      if (!paused && container) {
        const maxScroll = container.scrollWidth - container.clientWidth
        if (container.scrollLeft >= maxScroll - 10) {
          container.scrollLeft = 0
        } else {
          container.scrollLeft += 1
        }
      }
    }, 20)

    const handleEnter = () => { paused = true }
    const handleLeave = () => { paused = false }
    container.addEventListener('mouseenter', handleEnter)
    container.addEventListener('mouseleave', handleLeave)
    return () => {
      clearInterval(interval)
      container.removeEventListener('mouseenter', handleEnter)
      container.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  return (
    <div className="overflow-hidden">
      {/* ─── Section 1.1: Hero ─── */}
      <section className="relative min-h-screen flex items-center justify-center bg-brand-bg">
        {/* 3D Background */}
        <div className="absolute inset-0 z-0">
          <Suspense fallback={null}>
            <Canvas
              gl={{ alpha: true, antialias: true }}
              camera={{ position: [0, 2, 8], fov: 50 }}
              style={{ background: 'transparent' }}
            >
              <HeroScene />
            </Canvas>
          </Suspense>
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-purple/40 bg-brand-purple/10 text-xs font-medium text-brand-violet mb-6">
              🚀 Premium Web Agency
            </span>
          </motion.div>

          <motion.h1
            className="text-5xl sm:text-6xl md:text-8xl font-black tracking-tight leading-[1.05] mb-6"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            We Build Websites
            <br />
            That <span className="glow-text">Sell.</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-brand-muted max-w-2xl mx-auto mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            ManaBuy crafts conversion-focused, futuristic websites for businesses ready to dominate their market.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
          >
            <Link
              to="/get-quote"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-brand-purple text-white font-semibold hover:bg-brand-violet transition-all duration-300 purple-glow hover:scale-105"
            >
              Start Your Project <ArrowRight size={18} />
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-white/20 text-white font-semibold hover:bg-white/5 transition-all duration-300 hover:border-brand-purple/50"
            >
              View Our Work
            </Link>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="mt-16 flex flex-col items-center gap-2 text-brand-muted/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <ChevronDown size={24} className="animate-bounce-arrow" />
            <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
          </motion.div>
        </div>
      </section>

      {/* ─── Section 1.2: Client Logo Marquee ─── */}
      <section className="py-10 bg-brand-bg border-y border-brand-border/20 overflow-hidden">
        <div className="flex animate-marquee" style={{ width: 'max-content' }}>
          {[...marqueeNames, ...marqueeNames].map((name, i) => (
            <div key={i} className="flex items-center shrink-0 mx-6">
              <span className="text-sm font-semibold text-brand-muted/40 uppercase tracking-wider whitespace-nowrap">
                {name}
              </span>
              <span className="ml-6 w-1.5 h-1.5 rounded-full bg-brand-purple/30" />
            </div>
          ))}
        </div>
      </section>

      {/* ─── Section 1.3: Services Overview ─── */}
      <section className="py-20 md:py-28 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs uppercase tracking-[0.2em] text-brand-purple font-semibold">What We Do</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
              Services That Power <span className="glow-text">Digital Growth</span>
            </h2>
            <p className="text-brand-muted max-w-2xl mx-auto">
              We empower businesses to grow through expert Website Development, Digital Marketing, and SEO.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((svc, i) => (
              <GlowCard key={svc.title} delay={i * 0.1} className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-brand-purple/15 flex items-center justify-center mb-5 animate-pulse-glow">
                  <svc.icon size={28} className="text-brand-violet" />
                </div>
                <h3 className="text-xl font-bold mb-3">{svc.title}</h3>
                <p className="text-brand-muted text-sm leading-relaxed mb-4">{svc.desc}</p>
                <Link
                  to={svc.path}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-brand-violet hover:text-brand-glow transition-colors"
                >
                  View Service <ArrowRight size={14} />
                </Link>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Section 1.4: 3D Feature Showcase ─── */}
      <section className="py-20 md:py-28 bg-brand-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Left: Tabs */}
            <div>
              <div className="flex flex-wrap gap-2 mb-8">
                {featureTabs.map((tab, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTab(i)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      activeTab === i
                        ? 'bg-brand-purple text-white purple-glow'
                        : 'bg-brand-surface border border-brand-border/50 text-brand-muted hover:border-brand-purple/40'
                    }`}
                  >
                    {tab.title.split(' ').slice(0, 2).join(' ')}
                  </button>
                ))}
              </div>

              {featureTabs.map((tab, i) => (
                activeTab === i && (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <h3 className="text-2xl md:text-3xl font-bold mb-4">{tab.title}</h3>
                    <p className="text-brand-muted leading-relaxed mb-6">{tab.desc}</p>
                    <Link
                      to="/get-quote"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-purple text-white font-semibold hover:bg-brand-violet transition-all duration-300 purple-glow hover:scale-105"
                    >
                      Get Free Quotation <ArrowRight size={16} />
                    </Link>
                  </motion.div>
                )
              ))}
            </div>

            {/* Right: 3D Laptop */}
            <div className="h-[400px] rounded-2xl overflow-hidden">
              <Suspense fallback={<div className="w-full h-full flex items-center justify-center"><div className="purple-spinner" /></div>}>
                <Canvas
                  gl={{ alpha: true, antialias: true }}
                  camera={{ position: [0, 1, 6], fov: 45 }}
                  style={{ background: 'transparent' }}
                >
                  <FeatureScene activeTab={activeTab} />
                </Canvas>
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Section 1.5: Portfolio Preview ─── */}
      <section className="py-20 md:py-28 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Crafted for Impact. <span className="glow-text">Designed for Results.</span>
            </h2>
            <p className="text-brand-muted max-w-2xl mx-auto mb-8">
              We combine creativity, technology, and data-driven strategies to deliver solutions that grow with your business.
            </p>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-brand-violet font-semibold hover:text-brand-glow transition-colors"
            >
              View More Projects <ArrowRight size={16} />
            </Link>
          </motion.div>

          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 space-y-5">
            {portfolioProjects.map((project, i) => (
              <GlowCard key={i} delay={i * 0.05} className="break-inside-avoid p-0 overflow-hidden">
                <div
                  className="w-full flex items-center justify-center"
                  style={{
                    height: `${180 + (i % 3) * 40}px`,
                    background: `linear-gradient(135deg, rgba(124,58,237,${0.1 + (i % 4) * 0.05}), rgba(168,85,247,${0.05 + (i % 3) * 0.04}))`,
                  }}
                >
                  <div className="w-16 h-16 rounded-xl bg-brand-purple/20 flex items-center justify-center">
                    <Monitor size={28} className="text-brand-violet/60" />
                  </div>
                </div>
                <div className="p-5">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-brand-purple/10 text-brand-violet border border-brand-purple/20 mb-2">
                    {project.category}
                  </span>
                  <h4 className="font-semibold text-sm mb-2">{project.name}</h4>
                  <Link
                    to="/portfolio"
                    className="text-xs font-medium text-brand-violet hover:text-brand-glow transition-colors flex items-center gap-1"
                  >
                    View Project <ArrowRight size={12} />
                  </Link>
                </div>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Section 1.6: Stats Counter ─── */}
      <section className="py-16 bg-brand-bg relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-purple to-transparent" />
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <CounterStat end={150} suffix="+" label="Websites Built" />
            <CounterStat end={15} suffix="+" label="Industries" />
            <CounterStat end={98} suffix="%" label="Satisfaction" />
            <CounterStat end={3} suffix="+" label="Years Experience" />
          </div>
        </div>
      </section>

      {/* ─── Section 1.7: Why Choose ManaBuy ─── */}
      <section className="py-20 md:py-28 bg-brand-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why <span className="glow-text">ManaBuy</span>?
            </h2>
            <p className="text-brand-muted max-w-xl mx-auto">
              We don&apos;t just build websites – we build digital success.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseItems.map((item, i) => (
              <motion.div
                key={item.title}
                className="glass-card p-6"
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="w-12 h-12 rounded-xl bg-brand-purple/15 flex items-center justify-center mb-4 text-2xl">
                  {item.emoji}
                </div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-brand-muted text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Section 1.8: Testimonials ─── */}
      <section className="py-20 md:py-28 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              What Our <span className="glow-text">Clients Say</span>
            </h2>
            <p className="text-brand-muted flex items-center justify-center gap-2">
              Rated 4.8/5
              <span className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </span>
              based on 250+ reviews
            </p>
          </motion.div>

          <div
            ref={testimonialRef}
            className="flex gap-5 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="glass-card p-6 min-w-[320px] sm:min-w-[380px] shrink-0 snap-start"
                style={{ transform: 'none' }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-brand-purple to-brand-violet flex items-center justify-center text-white font-bold text-sm">
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-xs text-brand-muted">{t.business}</p>
                  </div>
                </div>
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={14} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-brand-muted/90 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Section 1.9: Bottom CTA Banner ─── */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/30 via-brand-bg to-brand-violet/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(124,58,237,0.3),transparent_70%)]" />

        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Ready to Launch Your Website?
          </motion.h2>
          <motion.p
            className="text-brand-muted text-lg mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Join 150+ businesses that trust ManaBuy for their digital presence.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              to="/get-quote"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-brand-purple font-bold text-lg hover:bg-brand-glow transition-all duration-300 hover:scale-105 shadow-lg shadow-white/10"
            >
              Get a Free Quote Today <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

import React, { useRef, useState, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Html, useTexture } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Monitor, ArrowRight, ArrowLeft, ChevronLeft, ChevronRight,
  ShoppingBag, Gem, UtensilsCrossed, GraduationCap, Camera,
  Plane, Building, Paintbrush, Newspaper, Ship, Heart, Users,
  Rocket, ShoppingCart, Shirt, Globe, Search, Megaphone, Target
} from 'lucide-react'
import * as THREE from 'three'
import ParticleCanvas from '../components/ParticleCanvas'
import GlowCard from '../components/GlowCard'

/* ─── 3D Scenes ─── */
function FloatingMonitor() {
  const group = useRef()
  const texture = useTexture('/webdev_monitor_1.png')
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.3
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.2
    }
  })
  return (
    <group ref={group}>
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[3, 2, 0.1]} />
        <meshStandardMaterial color="#1E1B4B" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.5, 0.051]}>
        <planeGeometry args={[2.8, 1.8]} />
        <meshStandardMaterial map={texture} emissiveMap={texture} emissiveIntensity={0.5} emissive="white" />
      </mesh>
      <mesh position={[0, -0.7, 0]}>
        <cylinderGeometry args={[0.08, 0.25, 0.6, 8]} />
        <meshStandardMaterial wireframe color="#A855F7" emissive="#A855F7" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[0, -1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <boxGeometry args={[1.2, 0.4, 0.05]} />
        <meshStandardMaterial wireframe color="#A855F7" emissive="#A855F7" emissiveIntensity={0.3} />
      </mesh>
    </group>
  )
}

function OrbitingLabels() {
  const items = [
    { label: 'E-commerce', icon: ShoppingBag },
    { label: 'Healthcare', icon: Heart },
    { label: 'Education', icon: GraduationCap },
    { label: 'Restaurants', icon: UtensilsCrossed },
    { label: 'Travel', icon: Plane },
    { label: 'Fashion', icon: Shirt }
  ]
  return (
    <group rotation={[0.5, -0.3, 0]}>
      <mesh>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color="#A855F7" emissive="#A855F7" emissiveIntensity={0.4} wireframe />
      </mesh>
      {items.map((item, i) => (
        <OrbitingLabel key={i} item={item} index={i} total={items.length} />
      ))}
    </group>
  )
}

function OrbitingLabel({ item, index, total }) {
  const ref = useRef()
  const angle = (index / total) * Math.PI * 2
  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.5 + angle
    if (ref.current) {
      ref.current.position.x = Math.cos(t) * 2.5
      ref.current.position.y = Math.sin(t * 1.5) * 0.5
      ref.current.position.z = Math.sin(t) * 2.5
    }
  })
  return (
    <group ref={ref} scale={[0.5, 0.5, 0.5]}>
      <Html transform center>
        <div className="bg-[#0D0D1A]/80 backdrop-blur-md border border-brand-purple/30 px-3 py-1.5 rounded-xl flex items-center gap-2 shadow-[0_0_15px_rgba(168,85,247,0.3)]">
          <item.icon size={16} className="text-brand-purple" />
          <span className="font-medium text-white text-sm whitespace-nowrap">{item.label}</span>
        </div>
      </Html>
    </group>
  )
}

function IntegrationIcons() {
  const icons = [Search, Megaphone, Target, Monitor, Globe]
  return (
    <group rotation={[0.5, -0.3, 0]}>
      <mesh>
        <icosahedronGeometry args={[0.6, 0]} />
        <meshStandardMaterial wireframe color="#DDD6FE" emissive="#DDD6FE" emissiveIntensity={0.6} />
      </mesh>
      {icons.map((Icon, i) => (
        <OrbitingIcon key={i} Icon={Icon} index={i} total={icons.length} />
      ))}
    </group>
  )
}

function OrbitingIcon({ Icon, index, total }) {
  const ref = useRef()
  const angle = (index / total) * Math.PI * 2
  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.5 + angle
    if (ref.current) {
      ref.current.position.x = Math.cos(t) * 2
      ref.current.position.y = Math.sin(t * 2 + index) * 0.5
      ref.current.position.z = Math.sin(t) * 2
    }
  })
  return (
    <group ref={ref} scale={[0.5, 0.5, 0.5]}>
      <Html transform center>
        <div className="w-12 h-12 bg-gradient-to-br from-brand-purple to-brand-violet rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.5)]">
          <Icon size={20} className="text-white" />
        </div>
      </Html>
    </group>
  )
}

function LeadFormWireframe() {
  const group = useRef()
  const texture = useTexture('/webdev_slide_leads.png')
  useFrame((state) => {
    if (group.current) {
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.15
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
    }
  })
  return (
    <group ref={group}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.5, 2.5, 0.05]} />
        <meshStandardMaterial color="#1E1B4B" />
      </mesh>
      <mesh position={[0, 0, 0.026]}>
        <planeGeometry args={[2.4, 2.4]} />
        <meshStandardMaterial map={texture} emissiveMap={texture} emissiveIntensity={0.6} emissive="white" />
      </mesh>
    </group>
  )
}

function ServerCloud() {
  const group = useRef()
  useFrame((state) => {
    if (group.current) {
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
    }
  })
  return (
    <group ref={group}>
      {[-1, 0, 1].map((x, i) => (
        <group key={i} position={[x * 1.5, -0.5, 0]} scale={[0.5, 0.5, 0.5]}>
           <Html transform center>
             <div className="bg-[#0D0D1A]/90 border border-brand-purple/40 p-3 rounded-xl flex flex-col items-center gap-2 shadow-[0_0_15px_rgba(168,85,247,0.3)]">
               <Monitor size={20} className="text-brand-purple" />
               <div className="h-1 w-6 bg-brand-purple/50 rounded-full" />
             </div>
           </Html>
        </group>
      ))}
      <mesh position={[0, 1, 0]}>
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshStandardMaterial wireframe color="#A855F7" emissive="#A855F7" emissiveIntensity={0.5} />
      </mesh>
    </group>
  )
}

function MultiChannelArrows() {
  const icons = [Search, ShoppingCart, Globe, Monitor, Rocket]
  return (
    <group rotation={[0.5, -0.3, 0]}>
      <mesh>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color="#7C3AED" emissive="#7C3AED" emissiveIntensity={0.6} />
      </mesh>
      {icons.map((Icon, i) => (
        <OrbitingChannel key={i} Icon={Icon} index={i} total={icons.length} />
      ))}
    </group>
  )
}

function OrbitingChannel({ Icon, index, total }) {
  const ref = useRef()
  const angle = (index / total) * Math.PI * 2
  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.6 + angle
    if (ref.current) {
      ref.current.position.x = Math.cos(t) * 1.8
      ref.current.position.y = Math.sin(t * 1.5) * 0.5
      ref.current.position.z = Math.sin(t) * 1.8
    }
  })
  return (
    <group ref={ref} scale={[0.5, 0.5, 0.5]}>
      <Html transform center>
        <div className="w-10 h-10 bg-brand-bg border border-brand-purple rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(168,85,247,0.4)]">
          <Icon size={16} className="text-brand-purple" />
        </div>
      </Html>
    </group>
  )
}

function ShieldGear() {
  const group = useRef()
  useFrame((state) => {
    if (group.current) {
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.15
    }
  })
  return (
    <group ref={group}>
      <group scale={[0.6, 0.6, 0.6]}>
        <Html transform center>
          <div className="w-20 h-20 bg-[#0D0D1A]/80 backdrop-blur-md border border-brand-purple rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.5)]">
            <Heart size={32} className="text-brand-purple" />
          </div>
        </Html>
      </group>
      <SpinningTorus />
    </group>
  )
}

function SpinningTorus() {
  const ref1 = useRef()
  const ref2 = useRef()
  useFrame(() => {
    if(ref1.current) ref1.current.rotation.z += 0.01
    if(ref2.current) ref2.current.rotation.x += 0.01
  })
  return (
    <group>
      <mesh ref={ref1} rotation={[0, 0, 0]}>
        <torusGeometry args={[1.5, 0.02, 8, 32]} />
        <meshStandardMaterial color="#A855F7" emissive="#A855F7" emissiveIntensity={0.5} />
      </mesh>
      <mesh ref={ref2} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.5, 0.02, 8, 32]} />
        <meshStandardMaterial color="#7C3AED" emissive="#7C3AED" emissiveIntensity={0.5} />
      </mesh>
    </group>
  )
}

const slideScenes = [OrbitingLabels, IntegrationIcons, LeadFormWireframe, ServerCloud, MultiChannelArrows, ShieldGear]

/* ─── Data ─── */
const slides = [
  {
    title: 'Wide Range of Website Solutions',
    desc: 'From e-commerce stores to portfolio websites, we build solutions tailored to every industry. Whether you need a clothing brand site, restaurant menu, or an LMS platform — we\'ve got you covered.',
  },
  {
    title: 'Built-In Tools & Integrations',
    desc: 'Every website comes pre-integrated with essential tools: Razorpay payment gateway, WhatsApp chat widgets, Google Analytics, shipping integrations, and more — all configured and ready to use.',
  },
  {
    title: 'Lead Generation & Sales Ready',
    desc: 'Our websites are built with conversion in mind. Smart lead capture forms, strategic CTAs, and optimized landing pages ensure your site doesn\'t just look great — it generates real business.',
  },
  {
    title: 'Everything In One Place',
    desc: 'No juggling between providers. We handle design, development, domain registration, hosting, SSL certificates, email setup, and ongoing maintenance. One team, complete peace of mind.',
  },
  {
    title: 'Sell Anywhere, Reach Everyone',
    desc: 'Multi-channel ready websites that work seamlessly across devices and platforms. Integrate with social commerce, marketplaces, and build an omnichannel presence that reaches your customers wherever they are.',
  },
  {
    title: 'Website Maintenance & Support',
    desc: 'Your website needs ongoing care. We provide regular updates, security patches, performance optimization, content updates, and 24/7 technical support to keep your site running perfectly.',
  },
]

const niches = [
  { name: 'Clothing', sub: 'Apparel & Fashion Stores', icon: Shirt },
  { name: 'Shopify', sub: 'Product Sales & Orders', icon: ShoppingCart },
  { name: 'Jewellery', sub: 'Custom Ornaments', icon: Gem },
  { name: 'Foods / Restaurants', sub: 'Menu & Online Orders', icon: UtensilsCrossed },
  { name: 'E-commerce', sub: 'Watches & Accessories', icon: ShoppingBag },
  { name: 'LMS / Education', sub: 'Courses & Learning', icon: GraduationCap },
  { name: 'Travel / Bookings', sub: 'Trips & Events', icon: Plane },
  { name: 'Hospitality', sub: 'Hotels & Resorts', icon: Building },
  { name: 'Interiors', sub: 'Design & Construction', icon: Paintbrush },
  { name: 'Blogging / News', sub: 'Articles & Listings', icon: Newspaper },
  { name: 'Photography', sub: 'Gallery & Booking', icon: Camera },
  { name: 'Imports / Exports', sub: 'Logistics & Trade', icon: Ship },
  { name: 'Healthcare', sub: 'Clinics & Hospitals', icon: Heart },
  { name: 'Nonprofits / NGOs', sub: 'Donations & Volunteers', icon: Users },
  { name: 'Other Startups', sub: 'Branding & Services', icon: Rocket },
]

export default function WebDevelopment() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => setCurrentSlide((p) => (p + 1) % slides.length)
  const prevSlide = () => setCurrentSlide((p) => (p - 1 + slides.length) % slides.length)

  /* Auto-advance */
  React.useEffect(() => {
    const interval = setInterval(nextSlide, 8000)
    return () => clearInterval(interval)
  }, [])

  const CurrentScene = slideScenes[currentSlide]

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative py-32 md:py-40 bg-brand-bg overflow-hidden">
        <ParticleCanvas density={500} />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-purple/10 via-transparent to-brand-bg" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.h1
            className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Custom Websites Built for <span className="glow-text">Growth, Performance, and Visibility</span>
          </motion.h1>
          <motion.p
            className="text-lg text-brand-muted max-w-2xl mx-auto mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            We design and develop websites that don&apos;t just look great — they drive traffic, generate leads, and grow your business.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Link to="/get-quote" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-brand-purple text-white font-semibold hover:bg-brand-violet transition-all purple-glow hover:scale-105">
              Start Your Project <ArrowRight size={18} />
            </Link>
            <Link to="/portfolio" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-white/20 text-white font-semibold hover:bg-white/5 transition-all">
              View Our Work
            </Link>
          </motion.div>
        </div>

        {/* 3D floating monitor in hero */}
        <div className="absolute bottom-0 right-0 w-full md:w-1/2 h-[300px] hidden md:block">
          <Suspense fallback={null}>
            <Canvas gl={{ alpha: true, antialias: true }} camera={{ position: [0, 0, 5], fov: 45 }} style={{ background: 'transparent' }}>
              <ambientLight intensity={0.3} />
              <pointLight color="#7C3AED" intensity={2} position={[5, 5, 5]} />
              <FloatingMonitor />
            </Canvas>
          </Suspense>
        </div>
      </section>

      {/* Comprehensive Development */}
      <section className="py-20 bg-brand-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xs uppercase tracking-[0.2em] text-brand-purple font-semibold">Our Approach</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
                Comprehensive Website Development — <span className="glow-text">Everything You Need</span>
              </h2>
              <p className="text-brand-muted leading-relaxed mb-6">
                From domain registration to website maintenance, we provide end-to-end website development services. Every project includes custom design, responsive development, SEO optimization, hosting, SSL security, and ongoing support.
              </p>
              <Link to="/get-quote" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-purple text-white font-semibold hover:bg-brand-violet transition-all purple-glow hover:scale-105">
                Get Started <ArrowRight size={16} />
              </Link>
            </motion.div>

            <motion.div
              className="h-[350px] rounded-2xl overflow-hidden"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Suspense fallback={<div className="w-full h-full flex items-center justify-center"><div className="purple-spinner" /></div>}>
                <Canvas gl={{ alpha: true, antialias: true }} camera={{ position: [0, 0, 5], fov: 45 }} style={{ background: 'transparent' }}>
                  <ambientLight intensity={0.3} />
                  <pointLight color="#7C3AED" intensity={2} position={[5, 5, 5]} />
                  <FloatingMonitor />
                  <OrbitControls enableZoom={false} enablePan={false} />
                </Canvas>
              </Suspense>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature Slider */}
      <section className="py-20 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Text */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-sm font-semibold text-brand-purple">
                  {currentSlide + 1}/{slides.length}
                </span>
                <div className="flex-1 h-px bg-brand-border" />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">{slides[currentSlide].title}</h3>
                  <p className="text-brand-muted leading-relaxed mb-6">{slides[currentSlide].desc}</p>
                </motion.div>
              </AnimatePresence>

              <Link to="/get-quote" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-purple text-white font-semibold hover:bg-brand-violet transition-all purple-glow hover:scale-105 mb-8">
                Get Free Quotation <ArrowRight size={16} />
              </Link>

              {/* Nav */}
              <div className="flex items-center gap-3 mt-4">
                <button onClick={prevSlide} className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center hover:border-brand-purple transition-colors">
                  <ChevronLeft size={18} />
                </button>
                <div className="flex gap-2">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentSlide(i)}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === currentSlide ? 'bg-brand-purple w-6' : 'bg-brand-border'}`}
                    />
                  ))}
                </div>
                <button onClick={nextSlide} className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center hover:border-brand-purple transition-colors">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {/* 3D Scene */}
            <div className="h-[350px] rounded-2xl overflow-hidden">
              <Suspense fallback={<div className="w-full h-full flex items-center justify-center"><div className="purple-spinner" /></div>}>
                <Canvas gl={{ alpha: true, antialias: true }} camera={{ position: [0, 0, 5], fov: 45 }} style={{ background: 'transparent' }}>
                  <ambientLight intensity={0.3} />
                  <pointLight color="#7C3AED" intensity={2} position={[5, 5, 5]} />
                  <pointLight color="#A855F7" intensity={1} position={[-5, -3, 3]} />
                  <CurrentScene />
                  <OrbitControls enableZoom={false} enablePan={false} />
                </Canvas>
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* Website Niches Grid */}
      <section className="py-20 bg-brand-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Websites for <span className="glow-text">Every Industry</span>
            </h2>
            <p className="text-brand-muted max-w-2xl mx-auto">
              We specialize in building tailored websites across a wide range of industries and business types.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {niches.map((niche, i) => (
              <GlowCard key={niche.name} delay={i * 0.04} className="p-5">
                <div className="w-11 h-11 rounded-xl bg-brand-purple/15 flex items-center justify-center mb-3">
                  <niche.icon size={22} className="text-brand-violet" />
                </div>
                <h3 className="text-base font-bold mb-1">{niche.name}</h3>
                <p className="text-xs text-brand-muted mb-3">{niche.sub}</p>
                <Link to="/portfolio" className="text-xs font-medium text-brand-violet hover:text-brand-glow transition-colors flex items-center gap-1">
                  Explore <ArrowRight size={12} />
                </Link>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/30 via-brand-bg to-brand-violet/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(124,58,237,0.3),transparent_70%)]" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to Build Your Website?</h2>
          <p className="text-brand-muted text-lg mb-8">Get a custom, conversion-optimized website built by experts.</p>
          <Link to="/get-quote" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-brand-purple font-bold text-lg hover:bg-brand-glow transition-all hover:scale-105">
            Get a Free Quote <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  )
}

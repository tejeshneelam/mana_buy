import React, { useRef, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Html } from '@react-three/drei'
import { motion } from 'framer-motion'
import { Megaphone, ArrowRight, Share2, PenTool, BarChart3, Users, Lightbulb, Target, Zap } from 'lucide-react'
import * as THREE from 'three'
import ParticleCanvas from '../components/ParticleCanvas'
import GlowCard from '../components/GlowCard'
import CounterStat from '../components/CounterStat'

/* ─── 3D: Orbiting Social Platform Cubes ─── */
function SocialOrbit() {
  const platforms = [
    { color: '#E1306C', label: 'IG' },
    { color: '#1877F2', label: 'FB' },
    { color: '#0A66C2', label: 'IN' },
    { color: '#FF0000', label: 'YT' },
    { color: '#25D366', label: 'WA' },
    { color: '#1DA1F2', label: 'TW' },
  ]

  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.7, 16, 16]} />
        <meshStandardMaterial color="#7C3AED" emissive="#7C3AED" emissiveIntensity={0.5} wireframe />
      </mesh>
      {platforms.map((p, i) => (
        <OrbitCube key={i} color={p.color} index={i} total={platforms.length} label={p.label} />
      ))}
    </group>
  )
}

function OrbitCube({ color, index, total, label }) {
  const ref = useRef()
  const angle = (index / total) * Math.PI * 2
  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.5 + angle
    if (ref.current) {
      ref.current.position.x = Math.cos(t) * 2.5
      ref.current.position.y = Math.sin(t * 0.6 + index) * 0.7
      ref.current.position.z = Math.sin(t) * 2.5
    }
  })
  return (
    <group ref={ref} scale={[0.5, 0.5, 0.5]}>
      <Html transform center>
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-white text-lg shadow-lg backdrop-blur-md border-2 border-white/20 transition-transform duration-300" style={{ backgroundColor: color, boxShadow: `0 0 20px ${color}80` }}>
          {label}
        </div>
      </Html>
    </group>
  )
}

/* ─── Data ─── */
const pillars = [
  {
    icon: Share2,
    title: 'Social Media Management',
    desc: 'Strategic content planning, scheduling, and community management across Instagram, Facebook, LinkedIn, and more. We build your brand presence where your audience lives.',
  },
  {
    icon: Target,
    title: 'Meta Ads Campaigns',
    desc: 'High-performance Facebook and Instagram ad campaigns optimized for leads, sales, and brand awareness with proven targeting strategies.',
  },
  {
    icon: PenTool,
    title: 'Content Creation',
    desc: 'Eye-catching graphics, engaging copy, video content, and brand storytelling that captures attention and drives engagement across all platforms.',
  },
]

const results = [
  { number: 101, suffix: 'K+', label: 'Daily Visitors', client: 'Fashion Brand', color: 'from-pink-500 to-purple-500' },
  { number: 94, suffix: 'K+', label: 'Daily Visitors', client: 'Healthcare', color: 'from-blue-500 to-cyan-500' },
  { number: 88, suffix: 'K+', label: 'Daily Visitors', client: 'Food Brand', color: 'from-orange-500 to-red-500' },
]

const process = [
  { step: 1, title: 'Discovery', desc: 'We analyze your brand, market, competitors, and target audience to craft a tailored strategy.' },
  { step: 2, title: 'Strategy', desc: 'We build a comprehensive marketing roadmap with content calendar, ad plan, and KPIs.' },
  { step: 3, title: 'Execution', desc: 'Our team creates content, launches campaigns, and manages your daily digital presence.' },
  { step: 4, title: 'Optimize', desc: 'We continuously analyze performance, optimize campaigns, and scale what works best.' },
]

export default function DigitalMarketing() {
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
            Digital Marketing That Drives <span className="glow-text">Real Results</span>
          </motion.h1>
          <motion.p
            className="text-lg text-brand-muted max-w-2xl mx-auto mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            We help brands grow with data-driven social media management, compelling content, and high-ROI ad campaigns.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Link to="/get-quote" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-brand-purple text-white font-semibold purple-glow hover:scale-105 transition-all">
              Get Started <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 3 Pillars */}
      <section className="py-20 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((p, i) => (
              <GlowCard key={p.title} delay={i * 0.1} className="p-8 text-center">
                <div className="w-16 h-16 rounded-2xl bg-brand-purple/15 flex items-center justify-center mx-auto mb-5 animate-pulse-glow">
                  <p.icon size={32} className="text-brand-violet" />
                </div>
                <h3 className="text-xl font-bold mb-3">{p.title}</h3>
                <p className="text-brand-muted text-sm leading-relaxed">{p.desc}</p>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>

      {/* Feature: Boost Brand Visibility */}
      <section className="py-20 bg-brand-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Boost <span className="glow-text">Brand Visibility</span>
              </h2>
              <p className="text-brand-muted leading-relaxed mb-6">
                Our digital marketing team creates engaging content and manages your social media presence across all major platforms. We help you reach the right audience, build brand loyalty, and drive meaningful engagement that converts into real business growth.
              </p>
              <ul className="space-y-3 mb-6">
                {['Platform-specific content strategies', 'Audience growth & engagement', 'Monthly performance reports', 'Competitor analysis & insights'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-brand-text/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-purple shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/get-quote" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-purple text-white font-semibold purple-glow hover:scale-105 transition-all">
                Start Growing <ArrowRight size={16} />
              </Link>
            </motion.div>

            <motion.div
              className="h-[400px] rounded-2xl overflow-hidden"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Suspense fallback={<div className="w-full h-full flex items-center justify-center"><div className="purple-spinner" /></div>}>
                <Canvas gl={{ alpha: true, antialias: true }} camera={{ position: [0, 0, 6], fov: 45 }} style={{ background: 'transparent' }}>
                  <ambientLight intensity={0.3} />
                  <pointLight color="#7C3AED" intensity={2} position={[5, 5, 5]} />
                  <pointLight color="#A855F7" intensity={1} position={[-5, -3, 3]} />
                  <SocialOrbit />
                  <OrbitControls enableZoom={false} enablePan={false} />
                </Canvas>
              </Suspense>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Results Showcase */}
      <section className="py-20 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Results That <span className="glow-text">Speak</span>
            </h2>
            <p className="text-brand-muted">Real numbers from real clients we&apos;ve worked with.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {results.map((r, i) => (
              <GlowCard key={r.client} delay={i * 0.1} className="p-8 text-center">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${r.color} flex items-center justify-center mx-auto mb-4 opacity-80`}>
                  <BarChart3 size={28} className="text-white" />
                </div>
                <div className="text-4xl md:text-5xl font-black glow-text mb-2">
                  <CounterStat end={r.number} suffix={r.suffix} label="" />
                </div>
                <p className="text-brand-text font-semibold">{r.label}</p>
                <p className="text-brand-muted text-sm mt-1">{r.client}</p>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-brand-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              How We <span className="glow-text">Work</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {process.map((p, i) => (
              <motion.div
                key={p.step}
                className="relative text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <div className="w-14 h-14 rounded-full bg-brand-purple flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg purple-glow">
                  {p.step}
                </div>
                {i < process.length - 1 && (
                  <div className="hidden md:block absolute top-7 left-[60%] w-full h-px bg-gradient-to-r from-brand-purple to-brand-violet/30" />
                )}
                <h3 className="text-lg font-bold mb-2">{p.title}</h3>
                <p className="text-brand-muted text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/30 via-brand-bg to-brand-violet/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(124,58,237,0.3),transparent_70%)]" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to Grow Your Brand?</h2>
          <p className="text-brand-muted text-lg mb-8">Let&apos;s create a marketing strategy that delivers real results.</p>
          <Link to="/get-quote" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-brand-purple font-bold text-lg hover:bg-brand-glow transition-all hover:scale-105">
            Get a Free Quote <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  )
}

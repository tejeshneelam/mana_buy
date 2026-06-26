import React, { useRef, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Html } from '@react-three/drei'
import { motion } from 'framer-motion'
import { Search, ArrowRight, Globe, Link2, Settings, MapPin, TrendingUp, FileSearch, BarChart3, CheckCircle } from 'lucide-react'
import * as THREE from 'three'
import ParticleCanvas from '../components/ParticleCanvas'
import GlowCard from '../components/GlowCard'
import CounterStat from '../components/CounterStat'

/* ─── 3D: Search bar with floating keywords ─── */
function SearchBarScene() {
  const group = useRef()
  useFrame((state) => {
    if (group.current) {
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.1
    }
  })

  return (
    <group ref={group} rotation={[0.2, -0.2, 0]}>
      {/* Search bar HTML */}
      <group position={[0, -0.5, 0]} scale={[0.5, 0.5, 0.5]}>
        <Html transform center>
           <div className="w-96 max-w-full bg-[#0D0D1A]/90 backdrop-blur-md border border-brand-purple rounded-full py-4 px-6 flex items-center gap-4 shadow-[0_0_30px_rgba(168,85,247,0.4)]">
              <Search className="text-brand-purple" size={24} />
              <div className="text-brand-muted text-lg tracking-widest font-mono whitespace-nowrap overflow-hidden border-r-2 border-brand-purple pr-1 animate-pulse">grow my business...</div>
              <div className="ml-auto w-10 h-10 rounded-full bg-gradient-to-br from-brand-purple to-brand-violet flex items-center justify-center shrink-0">
                <ArrowRight size={20} className="text-white" />
              </div>
           </div>
        </Html>
      </group>
      
      {/* Floating keywords */}
      {[
        { text: '#SEO', y: 0.6, x: -1.8 },
        { text: '#Ranking', y: 1.4, x: 0.8 },
        { text: '#Traffic', y: 0.8, x: 1.8 },
        { text: '#Keywords', y: 1.6, x: -0.4 },
        { text: '#Backlinks', y: -0.2, x: -2.2 },
        { text: '#Growth', y: 1.8, x: 1.4 },
        { text: '#Google', y: 1.2, x: -1.2 },
        { text: '#Leads', y: 0.2, x: 2.2 },
      ].map((kw, i) => (
        <FloatingKeyword key={i} index={i} x={kw.x} baseY={kw.y} text={kw.text} />
      ))}
    </group>
  )
}

function FloatingKeyword({ index, x, baseY, text }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = baseY + Math.sin(state.clock.elapsedTime * 0.5 + index) * 0.3
      ref.current.position.x = x + Math.sin(state.clock.elapsedTime * 0.3 + index * 0.5) * 0.2
    }
  })
  return (
    <group ref={ref} position={[x, baseY, 0]} scale={[0.5, 0.5, 0.5]}>
       <Html transform center>
          <div className="bg-brand-purple/20 backdrop-blur-sm border border-brand-purple/50 px-4 py-2 rounded-full text-white font-medium text-sm shadow-[0_0_15px_rgba(168,85,247,0.2)]">
             {text}
          </div>
       </Html>
    </group>
  )
}

/* ─── Data ─── */
const seoPillars = [
  {
    icon: FileSearch,
    title: 'On-Page SEO',
    desc: 'Optimize your website content, meta tags, headings, internal linking, and page structure to improve search engine relevance and rankings.',
  },
  {
    icon: Link2,
    title: 'Off-Page SEO',
    desc: 'Build high-quality backlinks, manage brand mentions, and leverage external signals to boost your domain authority and search visibility.',
  },
  {
    icon: Settings,
    title: 'Technical SEO',
    desc: 'Ensure your site is fast, crawlable, and indexed properly. We fix speed issues, structured data, XML sitemaps, and mobile optimization.',
  },
  {
    icon: MapPin,
    title: 'Local SEO',
    desc: 'Dominate local search results with Google My Business optimization, local citations, reviews management, and geo-targeted strategies.',
  },
]

const processSteps = [
  { title: 'Audit', desc: 'Comprehensive website and competitor analysis', icon: FileSearch },
  { title: 'Strategy', desc: 'Custom SEO roadmap with keyword targets', icon: TrendingUp },
  { title: 'Execution', desc: 'On-page, off-page, and technical implementation', icon: Settings },
  { title: 'Results', desc: 'Track rankings, traffic, and conversions', icon: BarChart3 },
]

export default function SEO() {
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
            Boost Your Visibility with <span className="glow-text">Complete SEO Solutions</span>
          </motion.h1>
          <motion.p
            className="text-lg text-brand-muted max-w-2xl mx-auto mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            We help businesses rank higher, drive organic traffic, and convert visitors into customers through proven search engine optimization.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Link to="/get-quote" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-brand-purple text-white font-semibold purple-glow hover:scale-105 transition-all">
              Boost Your Rankings <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 4 SEO Pillars */}
      <section className="py-20 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="glow-text">SEO Services</span>
            </h2>
            <p className="text-brand-muted max-w-2xl mx-auto">
              A comprehensive approach covering all pillars of search engine optimization.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {seoPillars.map((p, i) => (
              <GlowCard key={p.title} delay={i * 0.1} className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-brand-purple/15 flex items-center justify-center mb-5 animate-pulse-glow">
                  <p.icon size={28} className="text-brand-violet" />
                </div>
                <h3 className="text-xl font-bold mb-3">{p.title}</h3>
                <p className="text-brand-muted text-sm leading-relaxed">{p.desc}</p>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>

      {/* 3D Search Scene */}
      <section className="py-20 bg-brand-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Keyword-Driven <span className="glow-text">Growth Strategy</span>
              </h2>
              <p className="text-brand-muted leading-relaxed mb-6">
                We research and target the keywords that matter most to your business. Our data-driven approach ensures every optimization effort contributes to higher rankings, more traffic, and better conversions.
              </p>
              <ul className="space-y-3 mb-6">
                {['In-depth keyword research & mapping', 'Competitor gap analysis', 'Content optimization & strategy', 'Monthly ranking & traffic reports'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-brand-text/80">
                    <CheckCircle size={16} className="text-brand-violet shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              className="h-[400px] rounded-2xl overflow-hidden"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Suspense fallback={<div className="w-full h-full flex items-center justify-center"><div className="purple-spinner" /></div>}>
                <Canvas gl={{ alpha: true, antialias: true }} camera={{ position: [0, 0.5, 5], fov: 45 }} style={{ background: 'transparent' }}>
                  <ambientLight intensity={0.3} />
                  <pointLight color="#7C3AED" intensity={2} position={[5, 5, 5]} />
                  <pointLight color="#A855F7" intensity={1} position={[-5, -3, 3]} />
                  <SearchBarScene />
                  <OrbitControls enableZoom={false} enablePan={false} />
                </Canvas>
              </Suspense>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-16 bg-brand-bg relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-purple to-transparent" />
        <div className="max-w-5xl mx-auto px-4">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-center mb-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Client <span className="glow-text">Growth Results</span>
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <CounterStat end={300} suffix="%" label="Traffic Increase" />
            <CounterStat end={50} suffix="+" label="Keywords Ranked" />
            <CounterStat end={95} suffix="%" label="Client Retention" />
            <CounterStat end={10} suffix="x" label="ROI Average" />
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-20 bg-brand-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our SEO <span className="glow-text">Process</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {processSteps.map((s, i) => (
              <motion.div
                key={s.title}
                className="relative text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <div className="w-14 h-14 rounded-full bg-brand-purple flex items-center justify-center mx-auto mb-4 purple-glow">
                  <s.icon size={24} className="text-white" />
                </div>
                {i < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-7 left-[60%] w-full h-px bg-gradient-to-r from-brand-purple to-brand-violet/30" />
                )}
                <h3 className="text-lg font-bold mb-2">{s.title}</h3>
                <p className="text-brand-muted text-sm">{s.desc}</p>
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
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to Rank Higher?</h2>
          <p className="text-brand-muted text-lg mb-8">Let our SEO experts drive organic traffic and growth for your business.</p>
          <Link to="/get-quote" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-brand-purple font-bold text-lg hover:bg-brand-glow transition-all hover:scale-105">
            Get a Free SEO Audit <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  )
}

import React, { useRef, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { motion } from 'framer-motion'
import { Target, ArrowRight, ShoppingCart, Users, MessageCircle, TrendingUp, Search, Palette, Rocket, BarChart3 } from 'lucide-react'
import * as THREE from 'three'
import ParticleCanvas from '../components/ParticleCanvas'
import GlowCard from '../components/GlowCard'
import CounterStat from '../components/CounterStat'

/* ─── 3D: Bullseye Target with Arrow ─── */
function BullseyeTarget() {
  const group = useRef()
  const arrowRef = useRef()

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y += 0.005
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
    }
    if (arrowRef.current) {
      const t = (state.clock.elapsedTime * 0.5) % 3
      if (t < 1) {
        arrowRef.current.position.z = 5 - t * 5
        arrowRef.current.material.opacity = t
      } else {
        arrowRef.current.position.z = 0
        arrowRef.current.material.opacity = 1
      }
    }
  })

  return (
    <group ref={group}>
      {[2, 1.5, 1, 0.5].map((radius, i) => (
        <mesh key={i} rotation={[0, 0, 0]}>
          <torusGeometry args={[radius, 0.06, 8, 32]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#7C3AED' : '#A855F7'}
            emissive={i % 2 === 0 ? '#7C3AED' : '#A855F7'}
            emissiveIntensity={0.6}
          />
        </mesh>
      ))}
      {/* Bullseye center */}
      <mesh>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#DDD6FE" emissive="#DDD6FE" emissiveIntensity={1} />
      </mesh>
      {/* Arrow */}
      <mesh ref={arrowRef} position={[0, 0, 3]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.08, 0.8, 8]} />
        <meshStandardMaterial color="#DDD6FE" emissive="#DDD6FE" emissiveIntensity={0.8} transparent opacity={0} />
      </mesh>
      {/* Arrow shaft */}
      <mesh position={[0, 0, 0.6]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 1, 4]} />
        <meshStandardMaterial color="#A855F7" emissive="#A855F7" emissiveIntensity={0.5} transparent opacity={0.6} />
      </mesh>
    </group>
  )
}

/* ─── Data ─── */
const campaignTypes = [
  {
    icon: ShoppingCart,
    title: 'Purchase Campaigns',
    desc: 'Drive direct sales with conversion-optimized ad campaigns targeting users ready to buy. We optimize for ROAS and cost-per-purchase.',
    result: '4.5x avg. ROAS',
  },
  {
    icon: Users,
    title: 'Lead Generation',
    desc: 'Capture high-quality leads with targeted forms and landing pages. Our lead gen campaigns deliver qualified prospects to your business.',
    result: '₹15 avg. CPL',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp Leads',
    desc: 'Drive direct conversations through WhatsApp click-to-chat ads. Get real inquiries from interested prospects ready to engage.',
    result: '₹8 avg. per chat',
  },
]

const caseStudies = [
  { spent: '₹50K', returned: '₹2.5L', roas: '5x ROAS', client: 'Fashion E-commerce', color: 'from-pink-500 to-purple-500' },
  { spent: '₹30K', returned: '₹1.8L', roas: '6x ROAS', client: 'Jewellery Store', color: 'from-amber-500 to-orange-500' },
  { spent: '₹25K', returned: '₹1.5L', roas: '6x ROAS', client: 'Food Delivery', color: 'from-green-500 to-emerald-500' },
]

const processSteps = [
  { step: 1, title: 'Research', desc: 'Audience analysis, competitor research, and market insights.', icon: Search },
  { step: 2, title: 'Creative', desc: 'High-converting ad creatives, copy, and landing pages.', icon: Palette },
  { step: 3, title: 'Launch', desc: 'Campaign setup, targeting, and budget optimization.', icon: Rocket },
  { step: 4, title: 'Optimize', desc: 'Continuous A/B testing, scaling winners, and cutting losses.', icon: BarChart3 },
]

export default function MetaAds() {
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
            Meta Ads Results That Drive <span className="glow-text">Real Sales & Leads</span>
          </motion.h1>
          <motion.p
            className="text-lg text-brand-muted max-w-2xl mx-auto mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            We create high-performing Facebook & Instagram ad campaigns that deliver measurable ROI, qualified leads, and real sales growth.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Link to="/get-quote" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-brand-purple text-white font-semibold purple-glow hover:scale-105 transition-all">
              Launch Your Campaign <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Campaign Types */}
      <section className="py-20 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {campaignTypes.map((c, i) => (
              <GlowCard key={c.title} delay={i * 0.1} className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-brand-purple/15 flex items-center justify-center mb-5 animate-pulse-glow">
                  <c.icon size={28} className="text-brand-violet" />
                </div>
                <h3 className="text-xl font-bold mb-3">{c.title}</h3>
                <p className="text-brand-muted text-sm leading-relaxed mb-4">{c.desc}</p>
                <span className="inline-block px-3 py-1 rounded-full bg-brand-purple/10 text-brand-violet text-xs font-semibold border border-brand-purple/20">
                  {c.result}
                </span>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>

      {/* 3D Bullseye Scene */}
      <section className="py-20 bg-brand-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              className="h-[400px] rounded-2xl overflow-hidden"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Suspense fallback={<div className="w-full h-full flex items-center justify-center"><div className="purple-spinner" /></div>}>
                <Canvas gl={{ alpha: true, antialias: true }} camera={{ position: [0, 0, 6], fov: 45 }} style={{ background: 'transparent' }}>
                  <ambientLight intensity={0.3} />
                  <pointLight color="#7C3AED" intensity={2} position={[5, 5, 5]} />
                  <pointLight color="#A855F7" intensity={1} position={[-5, -3, 3]} />
                  <BullseyeTarget />
                  <OrbitControls enableZoom={false} enablePan={false} />
                </Canvas>
              </Suspense>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Precision <span className="glow-text">Targeting</span>
              </h2>
              <p className="text-brand-muted leading-relaxed mb-6">
                Our Meta ads campaigns use advanced targeting, lookalike audiences, and retargeting to reach the right people at the right time. We continuously optimize for the metrics that matter most to your business.
              </p>
              <ul className="space-y-3">
                {['Custom & lookalike audiences', 'Retargeting & funnel optimization', 'Creative A/B testing', 'Real-time budget optimization'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-brand-text/80">
                    <Target size={14} className="text-brand-violet shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ROAS Case Studies */}
      <section className="py-20 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Real <span className="glow-text">Results</span>
            </h2>
            <p className="text-brand-muted">What our Meta ad campaigns have delivered for clients.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudies.map((cs, i) => (
              <GlowCard key={cs.client} delay={i * 0.1} className="p-8 text-center">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${cs.color} flex items-center justify-center mx-auto mb-5 opacity-80`}>
                  <TrendingUp size={28} className="text-white" />
                </div>
                <p className="text-brand-muted text-sm mb-2">Spent: <span className="text-brand-text font-semibold">{cs.spent}</span></p>
                <p className="text-3xl font-black glow-text mb-1">{cs.returned}</p>
                <p className="text-brand-violet font-semibold text-sm mb-3">{cs.roas}</p>
                <p className="text-brand-muted text-sm">{cs.client}</p>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-brand-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our Ads <span className="glow-text">Process</span>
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
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to Scale Your Ads?</h2>
          <p className="text-brand-muted text-lg mb-8">Let&apos;s build a campaign that delivers real, measurable results.</p>
          <Link to="/get-quote" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-brand-purple font-bold text-lg hover:bg-brand-glow transition-all hover:scale-105">
            Get a Free Quote <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  )
}

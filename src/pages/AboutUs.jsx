import React, { useRef, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { motion } from 'framer-motion'
import { ArrowRight, Linkedin, Instagram, Sparkles, Award, TrendingUp } from 'lucide-react'
import * as THREE from 'three'
import ParticleCanvas from '../components/ParticleCanvas'
import GlowCard from '../components/GlowCard'
import CounterStat from '../components/CounterStat'

/* ─── 3D: Double Ring Orbit ─── */
function DoubleRingOrbit() {
  const ring1 = useRef()
  const ring2 = useRef()
  const core = useRef()

  useFrame((state) => {
    if (ring1.current) ring1.current.rotation.x += 0.008
    if (ring2.current) ring2.current.rotation.y += 0.006
    if (core.current) {
      core.current.rotation.y += 0.01
      core.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.15
    }
  })

  return (
    <group ref={core}>
      {/* Core */}
      <mesh>
        <icosahedronGeometry args={[0.8, 1]} />
        <meshStandardMaterial color="#7C3AED" emissive="#7C3AED" emissiveIntensity={0.5} wireframe />
      </mesh>
      {/* Ring 1 */}
      <mesh ref={ring1}>
        <torusGeometry args={[2, 0.04, 8, 64]} />
        <meshStandardMaterial color="#A855F7" emissive="#A855F7" emissiveIntensity={0.6} />
      </mesh>
      {/* Ring 2 */}
      <mesh ref={ring2} rotation={[Math.PI / 2, Math.PI / 4, 0]}>
        <torusGeometry args={[2.5, 0.04, 8, 64]} />
        <meshStandardMaterial color="#DDD6FE" emissive="#DDD6FE" emissiveIntensity={0.6} />
      </mesh>
      {/* Orbiting nodes */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <OrbitNode key={i} index={i} />
      ))}
    </group>
  )
}

function OrbitNode({ index }) {
  const ref = useRef()
  const angle = (index / 6) * Math.PI * 2

  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.elapsedTime * 0.4 + angle
      const r = 2 + (index % 2) * 0.5
      ref.current.position.x = Math.cos(t) * r
      ref.current.position.y = Math.sin(t * 0.6) * 0.8
      ref.current.position.z = Math.sin(t) * r
    }
  })

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.1, 12, 12]} />
      <meshStandardMaterial color="#DDD6FE" emissive="#DDD6FE" emissiveIntensity={1} />
    </mesh>
  )
}

/* ─── Data ─── */
const team = [
  { name: 'Arjun Mehta', role: 'Founder & CEO', initials: 'AM' },
  { name: 'Priya Desai', role: 'Head of Design', initials: 'PD' },
  { name: 'Rohan Patil', role: 'Lead Developer', initials: 'RP' },
  { name: 'Ananya Rao', role: 'Marketing Director', initials: 'AR' },
  { name: 'Vikram Singh', role: 'SEO Specialist', initials: 'VS' },
  { name: 'Meera Gupta', role: 'Project Manager', initials: 'MG' },
]

const values = [
  {
    icon: Sparkles,
    title: 'Innovation',
    desc: 'We stay ahead of the curve, using the latest technologies and design trends to build solutions that set our clients apart.',
  },
  {
    icon: Award,
    title: 'Quality',
    desc: 'Every project meets our high standards of excellence. We never cut corners and ensure pixel-perfect delivery every time.',
  },
  {
    icon: TrendingUp,
    title: 'Results',
    desc: 'We measure success by the impact we create — more traffic, more leads, more sales. Real metrics that matter to your business.',
  },
]

export default function AboutUs() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative py-32 md:py-40 bg-brand-bg overflow-hidden">
        <ParticleCanvas density={500} />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-purple/10 via-transparent to-brand-bg" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.h1
            className="text-5xl md:text-7xl font-black tracking-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            The <span className="glow-text">ManaBuy</span> Story
          </motion.h1>
          <motion.p
            className="text-lg text-brand-muted max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            Since 2022, we&apos;ve been helping businesses build powerful digital presences through expert web development, marketing, and design.
          </motion.p>
        </div>
      </section>

      {/* Mission + 3D */}
      <section className="py-20 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                We Build. We Market. <span className="glow-text">We Grow.</span>
              </h2>
              <p className="text-brand-muted leading-relaxed mb-6">
                ManaBuy was born from a simple idea: businesses deserve websites that actually drive results. Too many companies were settling for generic templates and outdated designs. We set out to change that.
              </p>
              <p className="text-brand-muted leading-relaxed mb-6">
                Today, we&apos;re a full-service digital agency helping 150+ clients across 15+ industries. From stunning website development to data-driven digital marketing, we provide everything a business needs to succeed online.
              </p>
              <p className="text-brand-muted leading-relaxed">
                Our mission is to empower businesses of all sizes with premium digital solutions — without the premium price tag. We believe every business deserves a website that sells.
              </p>
            </motion.div>

            <motion.div
              className="h-[400px] rounded-2xl overflow-hidden"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Suspense fallback={<div className="w-full h-full flex items-center justify-center"><div className="purple-spinner" /></div>}>
                <Canvas gl={{ alpha: true, antialias: true }} camera={{ position: [0, 0, 6], fov: 45 }} style={{ background: 'transparent' }}>
                  <ambientLight intensity={0.3} />
                  <pointLight color="#7C3AED" intensity={2} position={[5, 5, 5]} />
                  <pointLight color="#A855F7" intensity={1} position={[-5, -3, 3]} />
                  <DoubleRingOrbit />
                  <OrbitControls enableZoom={false} enablePan={false} />
                </Canvas>
              </Suspense>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-brand-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Meet the <span className="glow-text">Team</span>
            </h2>
            <p className="text-brand-muted">The talented people behind ManaBuy&apos;s success.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <GlowCard key={member.name} delay={i * 0.1} className="p-6 text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-purple to-brand-violet flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                  {member.initials}
                </div>
                <h3 className="text-lg font-bold mb-1">{member.name}</h3>
                <p className="text-brand-muted text-sm mb-4">{member.role}</p>
                <div className="flex items-center justify-center gap-3">
                  <a href="#" className="w-8 h-8 rounded-full bg-brand-surface border border-brand-border/50 flex items-center justify-center text-brand-muted hover:text-brand-violet hover:border-brand-purple/50 transition-all">
                    <Linkedin size={14} />
                  </a>
                  <a href="#" className="w-8 h-8 rounded-full bg-brand-surface border border-brand-border/50 flex items-center justify-center text-brand-muted hover:text-brand-violet hover:border-brand-purple/50 transition-all">
                    <Instagram size={14} />
                  </a>
                </div>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="glow-text">Values</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <GlowCard key={v.title} delay={i * 0.1} className="p-8 text-center">
                <div className="w-16 h-16 rounded-2xl bg-brand-purple/15 flex items-center justify-center mx-auto mb-5 animate-pulse-glow">
                  <v.icon size={32} className="text-brand-violet" />
                </div>
                <h3 className="text-xl font-bold mb-3">{v.title}</h3>
                <p className="text-brand-muted text-sm leading-relaxed">{v.desc}</p>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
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

      {/* Bottom CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/30 via-brand-bg to-brand-violet/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(124,58,237,0.3),transparent_70%)]" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Want to Work With Us?</h2>
          <p className="text-brand-muted text-lg mb-8">Join the 150+ businesses that trust ManaBuy for their digital success.</p>
          <Link to="/get-quote" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-brand-purple font-bold text-lg hover:bg-brand-glow transition-all hover:scale-105">
            Get a Free Quote <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  )
}

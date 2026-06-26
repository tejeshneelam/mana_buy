import React, { useRef, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { motion } from 'framer-motion'
import { Monitor, Megaphone, Search, Target, ArrowRight, Code, BarChart3, Users, TrendingUp, Zap, RefreshCcw, Smile, Eye, ChartBar } from 'lucide-react'
import * as THREE from 'three'
import ParticleCanvas from '../components/ParticleCanvas'

/* ─── 3D Scene: Wireframe Monitor ─── */
function WireframeMonitor() {
  const group = useRef()
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.3
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.2
    }
  })
  return (
    <group ref={group}>
      <mesh position={[0, 0.8, 0]}>
        <boxGeometry args={[3, 2, 0.1]} />
        <meshStandardMaterial wireframe color="#7C3AED" emissive="#7C3AED" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0, -0.4, 0]}>
        <cylinderGeometry args={[0.1, 0.3, 0.8, 8]} />
        <meshStandardMaterial wireframe color="#A855F7" emissive="#A855F7" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[0, -0.8, 0]}>
        <boxGeometry args={[1.2, 0.05, 0.6]} />
        <meshStandardMaterial wireframe color="#A855F7" emissive="#A855F7" emissiveIntensity={0.3} />
      </mesh>
      {/* Floating code particles */}
      {[...Array(12)].map((_, i) => (
        <FloatingParticle key={i} index={i} />
      ))}
    </group>
  )
}

function FloatingParticle({ index }) {
  const ref = useRef()
  const speed = 0.3 + Math.random() * 0.5
  const radius = 2 + Math.random() * 1.5
  const offset = (index / 12) * Math.PI * 2

  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.elapsedTime * speed + offset
      ref.current.position.x = Math.cos(t) * radius
      ref.current.position.y = Math.sin(t * 0.7) * 1.5
      ref.current.position.z = Math.sin(t) * radius * 0.5
    }
  })

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.05, 8, 8]} />
      <meshStandardMaterial color="#DDD6FE" emissive="#DDD6FE" emissiveIntensity={1} />
    </mesh>
  )
}

/* ─── 3D Scene: Orbiting Social Cubes ─── */
function SocialCubes() {
  const group = useRef()
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y += 0.003
    }
  })
  const colors = ['#E1306C', '#1877F2', '#0A66C2', '#FF0000', '#25D366']
  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshStandardMaterial color="#7C3AED" emissive="#7C3AED" emissiveIntensity={0.4} wireframe />
      </mesh>
      {colors.map((color, i) => {
        const angle = (i / colors.length) * Math.PI * 2
        return (
          <OrbitingSocialCube key={i} color={color} angle={angle} index={i} />
        )
      })}
    </group>
  )
}

function OrbitingSocialCube({ color, angle, index }) {
  const ref = useRef()
  const radius = 2.5

  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.elapsedTime * 0.5 + angle
      ref.current.position.x = Math.cos(t) * radius
      ref.current.position.y = Math.sin(t * 0.5 + index) * 0.8
      ref.current.position.z = Math.sin(t) * radius
      ref.current.rotation.x += 0.02
      ref.current.rotation.y += 0.01
    }
  })

  return (
    <mesh ref={ref}>
      <boxGeometry args={[0.5, 0.5, 0.5]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} />
    </mesh>
  )
}

/* ─── 3D Scene: Bar Chart ─── */
function BarChart3D() {
  const group = useRef()
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2
    }
  })
  const heights = [1.2, 2.0, 1.5, 2.8, 2.2, 3.0]
  return (
    <group ref={group} position={[-1.5, -1.5, 0]}>
      {heights.map((h, i) => (
        <GlowingBar key={i} height={h} x={i * 0.7} index={i} />
      ))}
    </group>
  )
}

function GlowingBar({ height, x, index }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.elapsedTime + index * 0.5
      const scale = 0.8 + Math.sin(t) * 0.2
      ref.current.scale.y = scale
    }
  })
  return (
    <mesh ref={ref} position={[x, height / 2, 0]}>
      <boxGeometry args={[0.4, height, 0.4]} />
      <meshStandardMaterial
        color={index % 2 === 0 ? '#7C3AED' : '#A855F7'}
        emissive={index % 2 === 0 ? '#7C3AED' : '#A855F7'}
        emissiveIntensity={0.6}
        transparent
        opacity={0.8}
      />
    </mesh>
  )
}

/* ─── 3D Scene: Target Bullseye ─── */
function TargetBullseye() {
  const group = useRef()
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y += 0.005
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
    }
  })
  return (
    <group ref={group}>
      {[2, 1.5, 1, 0.5].map((radius, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, 0.05, 8, 32]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#7C3AED' : '#A855F7'}
            emissive={i % 2 === 0 ? '#7C3AED' : '#A855F7'}
            emissiveIntensity={0.6}
          />
        </mesh>
      ))}
      <mesh>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#DDD6FE" emissive="#DDD6FE" emissiveIntensity={1} />
      </mesh>
    </group>
  )
}

function SceneWrapper({ children }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight color="#7C3AED" intensity={2} position={[5, 5, 5]} />
      <pointLight color="#A855F7" intensity={1} position={[-5, -3, 3]} />
      {children}
      <OrbitControls enableZoom={false} enablePan={false} />
    </>
  )
}

/* ─── Service Data ─── */
const serviceData = [
  {
    icon: Monitor,
    title: 'Website Development',
    desc: 'We design and develop responsive, SEO-optimized websites from scratch. Every project includes custom design, domain setup, hosting, SSL security, and ongoing maintenance — delivering a complete web presence for your business.',
    bullets: ['Custom responsive design', 'Domain + Hosting + SSL included', 'SEO-optimized structure', 'Ongoing maintenance & support'],
    path: '/services/website-development',
    Scene: WireframeMonitor,
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    desc: 'Our digital marketing strategies are designed to build your brand, engage your audience, and drive real business growth. From social media management to content creation, we create campaigns that deliver measurable results.',
    bullets: ['Social media management', 'Content creation & strategy', 'Brand building & awareness', 'Performance analytics'],
    path: '/services/digital-marketing',
    Scene: SocialCubes,
  },
  {
    icon: Search,
    title: 'SEO Services',
    desc: 'Our comprehensive SEO services cover everything from keyword research to technical optimization. We help your business rank higher, drive organic traffic, and convert visitors into customers through proven search strategies.',
    bullets: ['On-page & off-page SEO', 'Technical SEO audits', 'Local SEO optimization', 'Keyword research & tracking'],
    path: '/services/seo',
    Scene: BarChart3D,
  },
  {
    icon: Target,
    title: 'Meta Ads',
    desc: 'We create and manage high-performing Meta advertising campaigns across Facebook and Instagram. Our data-driven approach ensures maximum ROI through precise targeting, compelling creatives, and continuous optimization.',
    bullets: ['Facebook & Instagram ads', 'Lead generation campaigns', 'Purchase & conversion tracking', 'A/B testing & optimization'],
    path: '/services/meta-ads',
    Scene: TargetBullseye,
  },
]

const whyChooseItems = [
  { emoji: '⚡', title: 'Expertise That Matters', desc: 'Skilled in web and marketing across multiple industries.' },
  { emoji: '🔄', title: 'End-to-End Support', desc: 'We assist from planning to post-launch and beyond.' },
  { emoji: '🎯', title: 'Custom Solutions', desc: 'We tailor every project to meet your business goals.' },
  { emoji: '😊', title: 'Happy Clients, Real Results', desc: 'Proven success stories from clients across sectors.' },
  { emoji: '🔍', title: 'Transparent Communication', desc: 'Honest pricing and updates throughout your project.' },
  { emoji: '📈', title: 'Result-Driven Approach', desc: 'Focused on real results: traffic, leads, and growth.' },
]

export default function Services() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative py-32 md:py-40 bg-brand-bg overflow-hidden">
        <ParticleCanvas density={500} />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-purple/10 via-transparent to-brand-bg" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.span
            className="inline-block text-xs uppercase tracking-[0.2em] text-brand-purple font-semibold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            What We Do
          </motion.span>
          <motion.h1
            className="text-5xl md:text-7xl font-black tracking-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Services That Drive <span className="glow-text">Digital Growth</span>
          </motion.h1>
          <motion.p
            className="text-lg text-brand-muted max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            From websites to ads to SEO — we cover your entire digital journey.
          </motion.p>
        </div>
      </section>

      {/* Service Feature Sections */}
      {serviceData.map((svc, i) => (
        <section
          key={svc.title}
          className={`py-20 ${i % 2 === 0 ? 'bg-brand-bg' : 'bg-brand-surface/30'}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              {/* 3D Scene */}
              <motion.div
                className={`h-[350px] md:h-[400px] rounded-2xl overflow-hidden ${i % 2 !== 0 ? 'lg:order-2' : ''}`}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <Suspense fallback={<div className="w-full h-full flex items-center justify-center"><div className="purple-spinner" /></div>}>
                  <Canvas
                    gl={{ alpha: true, antialias: true }}
                    camera={{ position: [0, 0, 6], fov: 45 }}
                    style={{ background: 'transparent' }}
                  >
                    <SceneWrapper>
                      <svc.Scene />
                    </SceneWrapper>
                  </Canvas>
                </Suspense>
              </motion.div>

              {/* Text */}
              <motion.div
                className={i % 2 !== 0 ? 'lg:order-1' : ''}
                initial={{ opacity: 0, x: i % 2 === 0 ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-purple/15 flex items-center justify-center">
                    <svc.icon size={24} className="text-brand-violet" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold">{svc.title}</h2>
                </div>
                <p className="text-brand-muted leading-relaxed mb-6">{svc.desc}</p>
                <ul className="space-y-3 mb-8">
                  {svc.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-3 text-sm text-brand-text/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-purple shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
                <Link
                  to={svc.path}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-purple text-white font-semibold hover:bg-brand-violet transition-all duration-300 purple-glow hover:scale-105"
                >
                  View Full Service <ArrowRight size={16} />
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* Why Choose Us */}
      <section className="py-20 bg-brand-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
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
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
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

      {/* Bottom CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/30 via-brand-bg to-brand-violet/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(124,58,237,0.3),transparent_70%)]" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Ready to Grow Your Business?
          </motion.h2>
          <motion.p
            className="text-brand-muted text-lg mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Let&apos;s discuss your project and create something extraordinary together.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link
              to="/get-quote"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-brand-purple font-bold text-lg hover:bg-brand-glow transition-all duration-300 hover:scale-105"
            >
              Get a Free Quote <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

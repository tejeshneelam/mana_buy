import React, { useState, useRef, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone, MapPin, MessageCircle, Send, CheckCircle2 } from 'lucide-react'
import ParticleCanvas from '../components/ParticleCanvas'
import GlowCard from '../components/GlowCard'

/* ─── 3D: Orbiting Communication Icons ─── */
function CommunicationOrbit() {
  const group = useRef()
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y += 0.005
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
    }
  })

  const icons = [
    { color: '#A855F7', size: 0.4 }, // Email
    { color: '#7C3AED', size: 0.5 }, // Chat
    { color: '#DDD6FE', size: 0.3 }, // Phone
  ]

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial color="#7C3AED" emissive="#7C3AED" emissiveIntensity={0.3} wireframe />
      </mesh>
      {icons.map((icon, i) => (
        <OrbitIcon key={i} index={i} total={icons.length} color={icon.color} size={icon.size} />
      ))}
    </group>
  )
}

function OrbitIcon({ index, total, color, size }) {
  const ref = useRef()
  const angle = (index / total) * Math.PI * 2

  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.elapsedTime * 0.8 + angle
      ref.current.position.x = Math.cos(t) * 2.5
      ref.current.position.y = Math.sin(t * 1.5) * 1.5
      ref.current.position.z = Math.sin(t) * 2.5
      ref.current.rotation.x += 0.02
      ref.current.rotation.y += 0.02
    }
  })

  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[size, 0]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} />
    </mesh>
  )
}

const contactInfo = [
  { icon: Mail, title: 'Email Us', desc: 'hello@manabuy.com', href: 'mailto:hello@manabuy.com', color: 'text-brand-violet' },
  { icon: Phone, title: 'Call Us', desc: '+91 98765 43210', href: 'tel:+919876543210', color: 'text-brand-glow' },
  { icon: MessageCircle, title: 'WhatsApp', desc: '+91 98765 43210', href: 'https://wa.me/919876543210', color: 'text-green-400' },
  { icon: MapPin, title: 'Visit Us', desc: 'Mumbai, Maharashtra, India', href: '#', color: 'text-brand-purple' },
]

export default function Contact() {
  const [formState, setFormState] = useState('idle') // idle, submitting, success

  const handleSubmit = (e) => {
    e.preventDefault()
    setFormState('submitting')
    // Simulate API call
    setTimeout(() => {
      setFormState('success')
      // Reset form after 3 seconds
      setTimeout(() => setFormState('idle'), 3000)
      e.target.reset()
    }, 1500)
  }

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative py-32 md:py-40 bg-brand-bg overflow-hidden">
        <ParticleCanvas density={400} />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-purple/10 via-transparent to-brand-bg" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.h1
            className="text-5xl md:text-7xl font-black tracking-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Let&apos;s Build Something <span className="glow-text">Great Together</span>
          </motion.h1>
          <motion.p
            className="text-lg text-brand-muted max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            Have a project in mind? We&apos;d love to hear about it. Send us a message and we&apos;ll respond within 24 hours.
          </motion.p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-brand-bg relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            
            {/* Left: Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl font-bold mb-8">Get in <span className="glow-text">Touch</span></h2>
              </motion.div>

              {contactInfo.map((info, i) => (
                <motion.a
                  key={info.title}
                  href={info.href}
                  target={info.href.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className="block"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <GlowCard className="p-5 flex items-center gap-5 hover:bg-brand-surface/50 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-brand-surface border border-brand-border/50 flex items-center justify-center shrink-0">
                      <info.icon size={22} className={info.color} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm mb-1">{info.title}</h3>
                      <p className="text-brand-muted text-sm">{info.desc}</p>
                    </div>
                  </GlowCard>
                </motion.a>
              ))}
            </div>

            {/* Right: Contact Form */}
            <motion.div
              className="lg:col-span-3"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="glass-card p-8 md:p-10 relative overflow-hidden h-full" style={{ transform: 'none' }}>
                <AnimatePresence mode="wait">
                  {formState === 'success' ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="absolute inset-0 flex flex-col items-center justify-center bg-brand-bg/80 backdrop-blur-sm z-10"
                    >
                      <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mb-6">
                        <CheckCircle2 size={48} className="text-green-400" />
                      </div>
                      <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                      <p className="text-brand-muted text-center max-w-sm">
                        Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-brand-muted ml-1">Full Name *</label>
                          <input
                            type="text"
                            required
                            placeholder="John Doe"
                            className="w-full px-5 py-3.5 rounded-xl bg-brand-surface border border-brand-border/50 text-brand-text placeholder-brand-muted/40 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/30 transition-all"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-brand-muted ml-1">Email Address *</label>
                          <input
                            type="email"
                            required
                            placeholder="john@example.com"
                            className="w-full px-5 py-3.5 rounded-xl bg-brand-surface border border-brand-border/50 text-brand-text placeholder-brand-muted/40 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/30 transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-brand-muted ml-1">Phone Number</label>
                          <input
                            type="tel"
                            placeholder="+91 98765 43210"
                            className="w-full px-5 py-3.5 rounded-xl bg-brand-surface border border-brand-border/50 text-brand-text placeholder-brand-muted/40 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/30 transition-all"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-brand-muted ml-1">Service Needed *</label>
                          <select
                            required
                            className="w-full px-5 py-3.5 rounded-xl bg-brand-surface border border-brand-border/50 text-brand-text focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/30 transition-all appearance-none cursor-pointer"
                          >
                            <option value="">Select a service</option>
                            <option value="web">Website Development</option>
                            <option value="marketing">Digital Marketing</option>
                            <option value="seo">SEO</option>
                            <option value="ads">Meta Ads</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-brand-muted ml-1">Your Message *</label>
                        <textarea
                          required
                          rows={4}
                          placeholder="Tell us about your project, goals, and timeline..."
                          className="w-full px-5 py-3.5 rounded-xl bg-brand-surface border border-brand-border/50 text-brand-text placeholder-brand-muted/40 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/30 transition-all resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={formState === 'submitting'}
                        className="w-full py-4 rounded-xl bg-brand-purple text-white font-semibold flex items-center justify-center gap-2 hover:bg-brand-violet transition-all duration-300 purple-glow disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {formState === 'submitting' ? (
                          <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>Send Message <Send size={18} /></>
                        )}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 3D Scene Bottom */}
      <section className="h-[300px] w-full bg-brand-bg relative border-t border-brand-border/20">
        <Suspense fallback={<div className="w-full h-full flex items-center justify-center"><div className="purple-spinner" /></div>}>
          <Canvas gl={{ alpha: true, antialias: true }} camera={{ position: [0, 0, 8], fov: 45 }} style={{ background: 'transparent' }}>
            <ambientLight intensity={0.3} />
            <pointLight color="#7C3AED" intensity={2} position={[5, 5, 5]} />
            <pointLight color="#A855F7" intensity={1} position={[-5, -3, 3]} />
            <CommunicationOrbit />
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1} />
          </Canvas>
        </Suspense>
      </section>
    </div>
  )
}

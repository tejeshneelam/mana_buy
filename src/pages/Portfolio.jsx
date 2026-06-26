import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight, Monitor, Shirt, ShoppingCart, Gem, UtensilsCrossed,
  ShoppingBag, Camera, GraduationCap, Paintbrush, Plane, Ship,
  Newspaper, Building, Heart, Users, Rocket
} from 'lucide-react'
import ParticleCanvas from '../components/ParticleCanvas'
import GlowCard from '../components/GlowCard'

const categories = [
  { id: 'clothing', name: 'Clothing Websites', sub: 'Apparel & Online Garment Stores', icon: Shirt, filter: 'other' },
  { id: 'shopify', name: 'Shopify Websites', sub: 'Product sales & order tracking', icon: ShoppingCart, filter: 'e-commerce' },
  { id: 'jewellery', name: 'Jewellery Websites', sub: 'Imitation & Custom Ornaments', icon: Gem, filter: 'e-commerce' },
  { id: 'foods', name: 'Foods / Restaurants', sub: 'Online Orders & Menu Display', icon: UtensilsCrossed, filter: 'other' },
  { id: 'ecommerce', name: 'E-commerce / Accessories', sub: 'Watches, Perfumes & Wearables', icon: ShoppingBag, filter: 'e-commerce' },
  { id: 'photography', name: 'Photography', sub: 'Gallery & booking form', icon: Camera, filter: 'other' },
  { id: 'lms', name: 'LMS / Education', sub: 'Courses & student access', icon: GraduationCap, filter: 'education' },
  { id: 'interiors', name: 'Interiors / Construction', sub: 'Portfolio & Real Estate', icon: Paintbrush, filter: 'other' },
  { id: 'travel', name: 'Travel / Bookings', sub: 'Events & trip booking', icon: Plane, filter: 'other' },
  { id: 'imports', name: 'Imports / Exports', sub: 'Logistics & Transportation', icon: Ship, filter: 'other' },
  { id: 'blogging', name: 'Blogging / News', sub: 'Articles & Listings', icon: Newspaper, filter: 'other' },
  { id: 'hospitality', name: 'Hospitality', sub: 'Hotel & Resort websites', icon: Building, filter: 'hospitality' },
  { id: 'healthcare', name: 'Healthcare', sub: 'For doctors, clinics, and Hospitals', icon: Heart, filter: 'healthcare' },
  { id: 'nonprofits', name: 'Nonprofits / NGOs', sub: 'Donations & volunteer forms', icon: Users, filter: 'other' },
  { id: 'startups', name: 'Other Startup Websites', sub: 'Branding & Service Showcase', icon: Rocket, filter: 'other' },
]

const filters = [
  { key: 'all', label: 'All' },
  { key: 'e-commerce', label: 'E-commerce' },
  { key: 'healthcare', label: 'Healthcare' },
  { key: 'education', label: 'Education' },
  { key: 'hospitality', label: 'Hospitality' },
  { key: 'other', label: 'Other' },
]

function PortfolioCard({ index, catName }) {
  const gradients = [
    'from-brand-purple/20 to-brand-violet/10',
    'from-brand-violet/20 to-brand-purple/10',
    'from-indigo-500/15 to-brand-purple/10',
    'from-brand-purple/15 to-fuchsia-500/10',
  ]
  return (
    <div className="glass-card overflow-hidden group" style={{ transform: 'none' }}>
      <div className={`w-full h-40 bg-gradient-to-br ${gradients[index % gradients.length]} flex items-center justify-center`}>
        <div className="w-14 h-14 rounded-xl bg-brand-purple/20 flex items-center justify-center group-hover:scale-110 transition-transform">
          <Monitor size={24} className="text-brand-violet/60" />
        </div>
      </div>
      <div className="p-4">
        <h4 className="font-semibold text-sm mb-1">{catName} Project {index + 1}</h4>
        <Link
          to="/contact"
          className="text-xs font-medium text-brand-violet hover:text-brand-glow transition-colors flex items-center gap-1"
        >
          View Project <ArrowRight size={12} />
        </Link>
      </div>
    </div>
  )
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filtered = activeFilter === 'all'
    ? categories
    : categories.filter((c) => c.filter === activeFilter)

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
            Our Work <span className="glow-text">Speaks for Itself</span>
          </motion.h1>
          <motion.p
            className="text-lg text-brand-muted max-w-2xl mx-auto mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            Explore our portfolio of websites built across multiple industries — each crafted for impact, performance, and results.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Link to="/get-quote" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-brand-purple text-white font-semibold purple-glow hover:scale-105 transition-all">
              Get Your Quote <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="py-8 bg-brand-bg border-b border-brand-border/20 sticky top-16 md:top-20 z-30 backdrop-blur-xl bg-brand-bg/80">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === f.key
                  ? 'bg-brand-purple text-white purple-glow'
                  : 'bg-brand-surface border border-brand-border/50 text-brand-muted hover:border-brand-purple/40 hover:text-brand-text'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-20"
            >
              {filtered.map((cat) => (
                <div key={cat.id}>
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-lg bg-brand-purple/15 flex items-center justify-center">
                        <cat.icon size={20} className="text-brand-violet" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold">{cat.name}</h2>
                        <p className="text-brand-muted text-sm">{cat.sub}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {[0, 1, 2, 3].map((i) => (
                      <PortfolioCard key={i} index={i} catName={cat.name.split('/')[0].trim()} />
                    ))}
                  </div>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 mt-5 text-sm font-semibold text-brand-violet hover:text-brand-glow transition-colors"
                  >
                    Explore Portfolio <ArrowRight size={14} />
                  </Link>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/30 via-brand-bg to-brand-violet/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(124,58,237,0.3),transparent_70%)]" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Like What You See?</h2>
          <p className="text-brand-muted text-lg mb-8">Let&apos;s build something amazing for your business too.</p>
          <Link to="/get-quote" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-brand-purple font-bold text-lg hover:bg-brand-glow transition-all hover:scale-105">
            Start Your Project <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  )
}

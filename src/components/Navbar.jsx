import React, { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Monitor, Megaphone, Search, Target, ChevronDown } from 'lucide-react'

const services = [
  {
    name: 'Website Development',
    desc: 'Responsive, SEO-ready websites with hosting & maintenance.',
    icon: Monitor,
    path: '/services/website-development',
  },
  {
    name: 'Digital Marketing',
    desc: 'Social media growth, content creation & brand building.',
    icon: Megaphone,
    path: '/services/digital-marketing',
  },
  {
    name: 'SEO',
    desc: 'Rankings, visibility & organic traffic strategies.',
    icon: Search,
    path: '/services/seo',
  },
  {
    name: 'Meta Ads',
    desc: 'High-ROI ad campaigns for leads & sales.',
    icon: Target,
    path: '/services/meta-ads',
  },
]

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services', hasDropdown: true },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setIsOpen(false)
    setShowDropdown(false)
  }, [location])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const linkClass = (path) => {
    const isActive = location.pathname === path || (path === '/services' && location.pathname.startsWith('/services'))
    return `relative text-sm font-medium transition-colors duration-300 ${
      isActive ? 'text-brand-violet' : 'text-brand-text/80 hover:text-brand-text'
    }`
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-brand-bg/80 backdrop-blur-xl border-b border-brand-border/50 shadow-lg shadow-brand-purple/5'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <span className="text-2xl font-black glow-text">ManaBuy</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) =>
                link.hasDropdown ? (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setShowDropdown(true)}
                    onMouseLeave={() => setShowDropdown(false)}
                  >
                    <NavLink to={link.path} className={linkClass(link.path)}>
                      <span className="flex items-center gap-1">
                        {link.name}
                        <ChevronDown
                          size={14}
                          className={`transition-transform duration-300 ${showDropdown ? 'rotate-180' : ''}`}
                        />
                      </span>
                      {(location.pathname === link.path || location.pathname.startsWith('/services')) && (
                        <motion.div
                          layoutId="activeNav"
                          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-purple to-brand-violet rounded-full"
                        />
                      )}
                    </NavLink>

                    {/* Mega Menu Dropdown */}
                    <AnimatePresence>
                      {showDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[560px]"
                        >
                          <div className="glass-card p-4 grid grid-cols-2 gap-3" style={{ transform: 'none' }}>
                            {services.map((svc) => (
                              <Link
                                key={svc.name}
                                to={svc.path}
                                className="flex items-start gap-3 p-3 rounded-xl hover:bg-brand-purple/10 transition-colors group"
                              >
                                <div className="w-10 h-10 rounded-lg bg-brand-purple/20 flex items-center justify-center shrink-0 group-hover:bg-brand-purple/30 transition-colors">
                                  <svc.icon size={20} className="text-brand-violet" />
                                </div>
                                <div>
                                  <p className="text-sm font-semibold text-brand-text">{svc.name}</p>
                                  <p className="text-xs text-brand-muted mt-0.5">{svc.desc}</p>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <NavLink key={link.name} to={link.path} className={linkClass(link.path)}>
                    {link.name}
                    {location.pathname === link.path && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-purple to-brand-violet rounded-full"
                      />
                    )}
                  </NavLink>
                )
              )}
            </div>

            {/* CTA + Hamburger */}
            <div className="flex items-center gap-4">
              <Link
                to="/get-quote"
                className="hidden md:inline-flex items-center px-5 py-2.5 rounded-full bg-brand-purple text-white text-sm font-semibold hover:bg-brand-violet transition-all duration-300 purple-glow hover:scale-105"
              >
                Get Free Quote
              </Link>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg text-brand-text"
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Full-Screen Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-brand-bg/95 backdrop-blur-xl flex flex-col items-center justify-center"
          >
            <div className="flex flex-col items-center gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <NavLink
                    to={link.path}
                    className="text-3xl font-bold text-brand-text hover:text-brand-violet transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </NavLink>
                </motion.div>
              ))}

              {/* Mobile services sub-links */}
              <div className="flex flex-col items-center gap-3 mt-2">
                {services.map((svc, i) => (
                  <motion.div
                    key={svc.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.08 }}
                  >
                    <Link
                      to={svc.path}
                      className="text-sm text-brand-muted hover:text-brand-violet transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      {svc.name}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="mt-6"
              >
                <Link
                  to="/get-quote"
                  className="inline-flex items-center px-8 py-3 rounded-full bg-brand-purple text-white font-semibold purple-glow"
                  onClick={() => setIsOpen(false)}
                >
                  Get Free Quote
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

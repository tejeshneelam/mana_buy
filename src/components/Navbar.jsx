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
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center mt-6 px-4 pointer-events-none">
        <nav
          className={`pointer-events-auto transition-all duration-500 rounded-full border flex items-center justify-between ${
            scrolled
              ? 'bg-[#0A0A15]/80 backdrop-blur-xl border-brand-purple/40 shadow-[0_0_30px_rgba(168,85,247,0.2)] py-3 px-6 w-full md:w-[90%] max-w-7xl'
              : 'bg-[#0D0D1A]/60 backdrop-blur-md border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.3)] py-4 px-8 w-full md:w-[90%] max-w-7xl'
          }`}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group outline-none">
            <span className="text-xl font-black text-white tracking-wide group-hover:text-brand-violet transition-colors duration-300">ManaBuy</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-2 ml-10 relative">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path || (link.path === '/services' && location.pathname.startsWith('/services'))
              
              if (link.hasDropdown) {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setShowDropdown(true)}
                    onMouseLeave={() => setShowDropdown(false)}
                  >
                    <NavLink to={link.path} className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 outline-none ${isActive ? 'text-white' : 'text-brand-muted hover:text-white'}`}>
                      {isActive && (
                        <motion.div
                          layoutId="activeNavBg"
                          className="absolute inset-0 bg-brand-purple/20 border border-brand-purple/50 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                          initial={false}
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-1">
                        {link.name}
                        <ChevronDown size={14} className={`transition-transform duration-300 ${showDropdown ? 'rotate-180 text-brand-purple' : ''}`} />
                      </span>
                    </NavLink>

                    {/* Mega Menu Dropdown */}
                    <AnimatePresence>
                      {showDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: 15, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-1/2 -translate-x-1/2 pt-6 w-[600px]"
                        >
                          <div className="bg-[#0A0A15]/95 backdrop-blur-2xl border border-brand-purple/30 rounded-2xl p-4 grid grid-cols-2 gap-4 shadow-[0_0_50px_rgba(168,85,247,0.15)] relative overflow-hidden" style={{ transform: 'none' }}>
                             {/* Ambient glow inside dropdown */}
                             <div className="absolute -top-20 -right-20 w-40 h-40 bg-brand-purple/20 blur-3xl rounded-full pointer-events-none" />
                             
                            {services.map((svc) => (
                              <Link
                                key={svc.name}
                                to={svc.path}
                                className="flex items-start gap-4 p-4 rounded-xl hover:bg-brand-purple/10 border border-transparent hover:border-brand-purple/20 transition-all duration-300 group outline-none relative z-10"
                              >
                                <div className="w-12 h-12 rounded-xl bg-brand-purple/10 flex items-center justify-center shrink-0 group-hover:bg-brand-purple/30 group-hover:scale-110 transition-all duration-300 shadow-[0_0_15px_rgba(168,85,247,0)] group-hover:shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                                  <svc.icon size={22} className="text-brand-violet group-hover:text-white transition-colors" />
                                </div>
                                <div>
                                  <p className="text-sm font-semibold text-white group-hover:text-brand-purple transition-colors">{svc.name}</p>
                                  <p className="text-xs text-brand-muted mt-1 leading-relaxed">{svc.desc}</p>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              }

              return (
                <NavLink key={link.name} to={link.path} className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 outline-none ${isActive ? 'text-white' : 'text-brand-muted hover:text-white'}`}>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBg"
                      className="absolute inset-0 bg-brand-purple/20 border border-brand-purple/50 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                      initial={false}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </NavLink>
              )
            })}
          </div>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-4 ml-auto md:ml-8 md:pl-8 md:border-l border-white/10">
            <Link
              to="/get-quote"
              className="hidden md:inline-flex items-center px-6 py-2.5 rounded-full bg-transparent border border-brand-purple text-white text-sm font-semibold hover:bg-brand-purple/20 transition-all duration-300 shadow-[0_0_15px_rgba(168,85,247,0.2)] hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] outline-none hover:scale-105"
            >
              Get Free Quote
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg text-white hover:bg-brand-purple/20 transition-colors outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Full-Screen Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-[#0D0D1A]/98 backdrop-blur-3xl flex flex-col items-center justify-center pt-20"
          >
            <div className="flex flex-col items-center gap-8 w-full max-w-xs">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="w-full text-center"
                >
                  <NavLink
                    to={link.path}
                    className="block w-full py-3 text-2xl font-bold text-white hover:text-brand-purple transition-colors outline-none"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </NavLink>
                </motion.div>
              ))}

              {/* Mobile CTA */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8 w-full"
              >
                <Link
                  to="/get-quote"
                  className="flex items-center justify-center w-full py-4 rounded-full bg-brand-purple text-white font-semibold shadow-[0_0_30px_rgba(168,85,247,0.4)] outline-none"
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

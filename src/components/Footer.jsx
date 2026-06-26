import React from 'react'
import { Link } from 'react-router-dom'
import { Instagram, Facebook, Linkedin, Youtube, MessageCircle } from 'lucide-react'

const serviceLinks = [
  { name: 'Website Development', path: '/services/website-development' },
  { name: 'Digital Marketing', path: '/services/digital-marketing' },
  { name: 'SEO Services', path: '/services/seo' },
  { name: 'Meta Ads', path: '/services/meta-ads' },
]

const portfolioNiches = [
  'E-commerce', 'Clothing', 'Jewellery', 'Foods/Restaurants',
  'LMS/Education', 'Photography', 'Travel/Bookings', 'Healthcare',
  'Hospitality', 'Interiors', 'Blogging/News', 'Imports/Exports',
  'Nonprofits/NGOs', 'Other Startups',
]

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Contact', path: '/contact' },
  { name: 'Get a Quote', path: '/get-quote' },
]

const socials = [
  { icon: Instagram, href: 'https://instagram.com/manabuy', label: 'Instagram', color: 'hover:text-pink-400' },
  { icon: Facebook, href: 'https://facebook.com/manabuy', label: 'Facebook', color: 'hover:text-blue-400' },
  { icon: Linkedin, href: 'https://linkedin.com/company/manabuy', label: 'LinkedIn', color: 'hover:text-blue-300' },
  { icon: Youtube, href: 'https://youtube.com/@manabuy', label: 'YouTube', color: 'hover:text-red-400' },
  { icon: MessageCircle, href: 'https://wa.me/919876543210', label: 'WhatsApp', color: 'hover:text-green-400' },
]

export default function Footer() {
  return (
    <footer className="relative bg-brand-bg pt-16 pb-8 border-t border-brand-border/30">
      {/* Top purple glow line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-purple to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-8 bg-brand-purple/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="text-2xl font-black glow-text">ManaBuy</Link>
            <p className="text-brand-muted text-sm mt-3 leading-relaxed">
              We build conversion-focused, futuristic websites for businesses ready to dominate their market.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`w-9 h-9 rounded-full bg-brand-surface border border-brand-border/50 flex items-center justify-center text-brand-muted transition-all duration-300 ${social.color} hover:border-brand-purple/50 hover:shadow-lg hover:shadow-brand-purple/20`}
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-text mb-4">Our Services</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-brand-muted hover:text-brand-violet transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Portfolio */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-text mb-4">Our Portfolio</h4>
            <ul className="space-y-2">
              {portfolioNiches.map((niche) => (
                <li key={niche}>
                  <Link
                    to="/portfolio"
                    className="text-xs text-brand-muted hover:text-brand-violet transition-colors duration-300"
                  >
                    {niche}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-text mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-brand-muted hover:text-brand-violet transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-text mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm text-brand-muted">
              <li>
                <span className="block text-xs text-brand-muted/60 uppercase tracking-wider">Email</span>
                <a href="mailto:hello@manabuy.com" className="hover:text-brand-violet transition-colors">
                  hello@manabuy.com
                </a>
              </li>
              <li>
                <span className="block text-xs text-brand-muted/60 uppercase tracking-wider">Phone</span>
                <a href="tel:+919876543210" className="hover:text-brand-violet transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li>
                <span className="block text-xs text-brand-muted/60 uppercase tracking-wider">WhatsApp</span>
                <a href="https://wa.me/919876543210" className="hover:text-brand-violet transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li>
                <span className="block text-xs text-brand-muted/60 uppercase tracking-wider">Address</span>
                <span>Mumbai, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-brand-border/30 pt-6 text-center">
          <p className="text-sm text-brand-muted">
            © {new Date().getFullYear()} ManaBuy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

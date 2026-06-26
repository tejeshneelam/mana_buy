import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, Phone, HelpCircle, X } from 'lucide-react'

export default function FloatingCTA() {
  const [showEnquiry, setShowEnquiry] = useState(false)

  return (
    <>
      {/* Desktop: right-side vertical pill */}
      <div className="hidden md:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col gap-3">
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center text-white shadow-lg shadow-green-500/30 hover:scale-110 transition-transform duration-300"
        >
          <MessageCircle size={22} />
        </a>
        <a
          href="tel:+919876543210"
          aria-label="Call us"
          className="w-12 h-12 rounded-full bg-brand-purple flex items-center justify-center text-white shadow-lg shadow-brand-purple/30 hover:scale-110 transition-transform duration-300"
        >
          <Phone size={22} />
        </a>
        <button
          onClick={() => setShowEnquiry(true)}
          aria-label="Quick Enquiry"
          className="w-12 h-12 rounded-full bg-brand-violet flex items-center justify-center text-white shadow-lg shadow-brand-violet/30 hover:scale-110 transition-transform duration-300"
        >
          <HelpCircle size={22} />
        </button>
      </div>

      {/* Mobile: bottom bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-brand-bg/90 backdrop-blur-xl border-t border-brand-border/50 px-4 py-2 flex items-center justify-around">
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 text-green-400"
        >
          <MessageCircle size={20} />
          <span className="text-[10px] font-medium">WhatsApp</span>
        </a>
        <a
          href="tel:+919876543210"
          className="flex flex-col items-center gap-1 text-brand-violet"
        >
          <Phone size={20} />
          <span className="text-[10px] font-medium">Call</span>
        </a>
        <button
          onClick={() => setShowEnquiry(true)}
          className="flex flex-col items-center gap-1 text-brand-glow"
        >
          <HelpCircle size={20} />
          <span className="text-[10px] font-medium">Enquiry</span>
        </button>
      </div>

      {/* Enquiry Modal */}
      <AnimatePresence>
        {showEnquiry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={() => setShowEnquiry(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-6 w-full max-w-md relative"
              style={{ transform: 'none' }}
            >
              <button
                onClick={() => setShowEnquiry(false)}
                className="absolute top-4 right-4 text-brand-muted hover:text-brand-text transition-colors"
              >
                <X size={20} />
              </button>

              <h3 className="text-xl font-bold mb-1">Quick Enquiry</h3>
              <p className="text-brand-muted text-sm mb-5">We&apos;ll get back to you within 24 hours.</p>

              <form
                onSubmit={(e) => { e.preventDefault(); setShowEnquiry(false) }}
                className="space-y-4"
              >
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-brand-surface border border-brand-border/50 text-brand-text text-sm placeholder-brand-muted/50 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/30 transition-all"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-brand-surface border border-brand-border/50 text-brand-text text-sm placeholder-brand-muted/50 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/30 transition-all"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 rounded-xl bg-brand-surface border border-brand-border/50 text-brand-text text-sm placeholder-brand-muted/50 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/30 transition-all"
                />
                <textarea
                  rows={3}
                  placeholder="Your Message"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-brand-surface border border-brand-border/50 text-brand-text text-sm placeholder-brand-muted/50 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/30 transition-all resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-brand-purple text-white font-semibold hover:bg-brand-violet transition-colors duration-300 purple-glow"
                >
                  Send Enquiry →
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

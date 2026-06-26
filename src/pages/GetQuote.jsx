import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react'
import ParticleCanvas from '../components/ParticleCanvas'

const services = ['Website Development', 'E-Commerce', 'Landing Page', 'Digital Marketing', 'SEO', 'Meta Ads']
const budgets = ['₹10K - ₹25K', '₹25K - ₹50K', '₹50K - ₹1L', '₹1L+']
const timelines = ['ASAP', '1 Month', '2-3 Months', 'Flexible']

export default function GetQuote() {
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', company: '',
    selectedServices: [], budget: '', timeline: '',
    websiteType: '', requirements: '', source: ''
  })

  const toggleService = (srv) => {
    setFormData(prev => ({
      ...prev,
      selectedServices: prev.selectedServices.includes(srv)
        ? prev.selectedServices.filter(s => s !== srv)
        : [...prev.selectedServices, srv]
    }))
  }

  const nextStep = () => {
    if (step < 3) setStep(step + 1)
  }

  const prevStep = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
    }, 2000)
  }

  // Animation variants
  const slideVariants = {
    enter: (direction) => ({ x: direction > 0 ? 50 : -50, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction) => ({ x: direction < 0 ? 50 : -50, opacity: 0 }),
  }

  return (
    <div className="min-h-screen bg-brand-bg relative flex flex-col items-center justify-center py-20 px-4 overflow-hidden">
      {/* Background */}
      <ParticleCanvas density={600} className="fixed inset-0 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/10 via-brand-bg to-brand-violet/10 fixed pointer-events-none" />

      {/* Confetti (only shown on success) */}
      {isSuccess && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="confetti-piece"
              style={{
                left: `${Math.random() * 100}vw`,
                backgroundColor: ['#7C3AED', '#A855F7', '#DDD6FE', '#3B82F6', '#10B981'][Math.floor(Math.random() * 5)],
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>
      )}

      {/* Form Container */}
      <div className="relative z-10 w-full max-w-2xl mt-16">
        
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-black mb-4">
            Get Your <span className="glow-text">Free Quote</span>
          </h1>
          <p className="text-brand-muted">Tell us about your project and we&apos;ll get back to you with a detailed proposal.</p>
        </div>

        <div className="glass-card p-6 md:p-10 relative overflow-hidden" style={{ transform: 'none' }}>
          
          {/* Progress Bar */}
          {!isSuccess && (
            <div className="mb-10 relative">
              <div className="absolute top-1/2 left-0 w-full h-1 bg-brand-border/50 -translate-y-1/2 rounded-full z-0" />
              <motion.div 
                className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-brand-purple to-brand-violet -translate-y-1/2 rounded-full z-0 transition-all duration-500"
                style={{ width: `${((step - 1) / 2) * 100}%` }}
              />
              <div className="relative z-10 flex justify-between">
                {[1, 2, 3].map((num) => (
                  <div 
                    key={num} 
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                      step >= num ? 'bg-brand-purple text-white shadow-lg shadow-brand-purple/30' : 'bg-brand-surface border border-brand-border text-brand-muted'
                    }`}
                  >
                    {step > num ? <CheckCircle2 size={16} /> : num}
                  </div>
                ))}
              </div>
            </div>
          )}

          <AnimatePresence mode="wait" custom={1}>
            {isSuccess ? (
              // Success Screen
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10"
              >
                <div className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={56} className="text-green-400" />
                </div>
                <h2 className="text-3xl font-bold mb-4">Quote Request Sent!</h2>
                <p className="text-brand-muted mb-8 max-w-md mx-auto">
                  Thank you for considering ManaBuy. Our team is reviewing your requirements and will contact you via email within 24 hours.
                </p>
                <Link to="/" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-brand-surface border border-brand-border text-brand-text hover:border-brand-purple hover:text-brand-violet transition-colors">
                  Return to Home
                </Link>
              </motion.div>

            ) : (
              // Form Steps
              <form onSubmit={step === 3 ? handleSubmit : (e) => { e.preventDefault(); nextStep(); }}>
                <motion.div
                  key={step}
                  custom={1}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ type: 'tween', duration: 0.3 }}
                >
                  {/* STEP 1: About You */}
                  {step === 1 && (
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold mb-6">Step 1: About You</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-brand-muted ml-1">Full Name *</label>
                          <input
                            type="text" required
                            value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                            className="w-full px-5 py-3.5 rounded-xl bg-brand-bg/50 border border-brand-border/50 text-brand-text focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/30 transition-all outline-none"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-brand-muted ml-1">Email Address *</label>
                          <input
                            type="email" required
                            value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                            className="w-full px-5 py-3.5 rounded-xl bg-brand-bg/50 border border-brand-border/50 text-brand-text focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/30 transition-all outline-none"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-brand-muted ml-1">Phone Number *</label>
                          <input
                            type="tel" required
                            value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                            className="w-full px-5 py-3.5 rounded-xl bg-brand-bg/50 border border-brand-border/50 text-brand-text focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/30 transition-all outline-none"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-brand-muted ml-1">Company / Brand Name</label>
                          <input
                            type="text"
                            value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})}
                            className="w-full px-5 py-3.5 rounded-xl bg-brand-bg/50 border border-brand-border/50 text-brand-text focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/30 transition-all outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: Your Project */}
                  {step === 2 && (
                    <div className="space-y-8">
                      <h3 className="text-xl font-bold mb-6">Step 2: Your Project</h3>
                      
                      <div className="space-y-3">
                        <label className="text-sm font-medium text-brand-muted ml-1 block">Services Needed (Select all that apply) *</label>
                        <div className="flex flex-wrap gap-3">
                          {services.map(srv => (
                            <button
                              key={srv} type="button"
                              onClick={() => toggleService(srv)}
                              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                                formData.selectedServices.includes(srv)
                                  ? 'bg-brand-purple text-white shadow-lg shadow-brand-purple/20 border border-brand-purple'
                                  : 'bg-brand-bg/50 border border-brand-border text-brand-muted hover:border-brand-purple/50'
                              }`}
                            >
                              {srv}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <label className="text-sm font-medium text-brand-muted ml-1 block">Estimated Budget *</label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          {budgets.map(b => (
                            <button
                              key={b} type="button"
                              onClick={() => setFormData({...formData, budget: b})}
                              className={`py-3 rounded-xl text-sm font-medium transition-all border ${
                                formData.budget === b
                                  ? 'bg-brand-purple/10 border-brand-purple text-brand-violet'
                                  : 'bg-brand-bg/50 border-brand-border text-brand-muted hover:border-brand-purple/30'
                              }`}
                            >
                              {b}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <label className="text-sm font-medium text-brand-muted ml-1 block">Project Timeline *</label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          {timelines.map(t => (
                            <button
                              key={t} type="button"
                              onClick={() => setFormData({...formData, timeline: t})}
                              className={`py-3 rounded-xl text-sm font-medium transition-all border ${
                                formData.timeline === t
                                  ? 'bg-brand-purple/10 border-brand-purple text-brand-violet'
                                  : 'bg-brand-bg/50 border-brand-border text-brand-muted hover:border-brand-purple/30'
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: Details */}
                  {step === 3 && (
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold mb-6">Step 3: Project Details</h3>
                      
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-brand-muted ml-1">Current Website (if any)</label>
                        <input
                          type="url" placeholder="https://www.yourdomain.com"
                          value={formData.websiteType} onChange={e => setFormData({...formData, websiteType: e.target.value})}
                          className="w-full px-5 py-3.5 rounded-xl bg-brand-bg/50 border border-brand-border/50 text-brand-text focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/30 transition-all outline-none"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-brand-muted ml-1">Project Requirements & Goals *</label>
                        <textarea
                          required rows={4}
                          placeholder="Please describe what you want to achieve, features needed, design preferences, etc..."
                          value={formData.requirements} onChange={e => setFormData({...formData, requirements: e.target.value})}
                          className="w-full px-5 py-3.5 rounded-xl bg-brand-bg/50 border border-brand-border/50 text-brand-text focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/30 transition-all outline-none resize-none"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-brand-muted ml-1">How did you hear about us?</label>
                        <select
                          value={formData.source} onChange={e => setFormData({...formData, source: e.target.value})}
                          className="w-full px-5 py-3.5 rounded-xl bg-brand-bg/50 border border-brand-border/50 text-brand-text focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/30 transition-all outline-none appearance-none"
                        >
                          <option value="">Select an option</option>
                          <option value="google">Google Search</option>
                          <option value="instagram">Instagram</option>
                          <option value="facebook">Facebook</option>
                          <option value="referral">Friend / Referral</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="flex items-center justify-between mt-10 pt-6 border-t border-brand-border/50">
                    {step > 1 ? (
                      <button
                        type="button" onClick={prevStep}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-brand-border text-brand-muted hover:text-brand-text hover:border-brand-muted transition-colors"
                      >
                        <ArrowLeft size={18} /> Back
                      </button>
                    ) : (
                      <div /> // Empty div for flex spacing
                    )}

                    {step < 3 ? (
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-brand-purple text-white font-semibold hover:bg-brand-violet transition-colors purple-glow"
                      >
                        Next Step <ArrowRight size={18} />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-brand-purple text-white font-semibold hover:bg-brand-violet transition-colors purple-glow disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>Submit Request <ArrowRight size={18} /></>
                        )}
                      </button>
                    )}
                  </div>

                </motion.div>
              </form>
            )}
          </AnimatePresence>

        </div>
      </div>
    </div>
  )
}

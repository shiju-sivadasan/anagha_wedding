'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { CheckCircle2, Send } from 'lucide-react'
import GlassCard from './GlassCard'
import GoldButton from './GoldButton'

export default function RSVP() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    guests: '1',
    attending: 'yes',
    days: 'both',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-ivory to-soft-cream" />
      
      <div className="relative z-10 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-script text-gold-dark mb-4">
            RSVP
          </h2>
          <p className="font-body text-gray-600 text-lg">
            Kindly respond by August 30, 2026
          </p>
        </motion.div>

        <GlassCard>
          <AnimatePresence mode="wait">
            {isSubmitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-center py-12"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="mb-6"
                >
                  <CheckCircle2 className="w-20 h-20 mx-auto text-emerald" />
                </motion.div>
                <h3 className="text-2xl font-script text-gold-dark mb-2">
                  Thank You!
                </h3>
                <p className="font-body text-gray-600">
                  Your response has been recorded. We look forward to seeing you!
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
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <label className="block font-body text-gray-700 mb-2 font-medium">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gold/30 bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all font-body"
                    placeholder="Enter your full name"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <label className="block font-body text-gray-700 mb-2 font-medium">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gold/30 bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all font-body"
                    placeholder="Enter your phone number"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <label className="block font-body text-gray-700 mb-2 font-medium">
                    Number of Guests
                  </label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gold/30 bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all font-body"
                  >
                    {[1, 2, 3, 4, 5].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 }}
                >
                  <label className="block font-body text-gray-700 mb-3 font-medium">
                    Which days will you attend?
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    <label className="cursor-pointer">
                      <input
                        type="radio"
                        name="days"
                        value="sep12"
                        checked={formData.days === 'sep12'}
                        onChange={handleChange}
                        className="hidden peer"
                      />
                      <div className="px-3 py-3 rounded-xl border-2 border-gold/30 bg-white/50 backdrop-blur-sm text-center peer-checked:border-gold peer-checked:bg-gold/10 transition-all font-body text-sm">
                        Sep 12
                      </div>
                    </label>
                    <label className="cursor-pointer">
                      <input
                        type="radio"
                        name="days"
                        value="sep13"
                        checked={formData.days === 'sep13'}
                        onChange={handleChange}
                        className="hidden peer"
                      />
                      <div className="px-3 py-3 rounded-xl border-2 border-gold/30 bg-white/50 backdrop-blur-sm text-center peer-checked:border-gold peer-checked:bg-gold/10 transition-all font-body text-sm">
                        Sep 13
                      </div>
                    </label>
                    <label className="cursor-pointer">
                      <input
                        type="radio"
                        name="days"
                        value="both"
                        checked={formData.days === 'both'}
                        onChange={handleChange}
                        className="hidden peer"
                      />
                      <div className="px-3 py-3 rounded-xl border-2 border-gold/30 bg-white/50 backdrop-blur-sm text-center peer-checked:border-gold peer-checked:bg-gold/10 transition-all font-body text-sm">
                        Both Days
                      </div>
                    </label>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.45 }}
                >
                  <label className="block font-body text-gray-700 mb-3 font-medium">
                    Will you attend?
                  </label>
                  <div className="flex gap-4">
                    <label className="flex-1 cursor-pointer">
                      <input
                        type="radio"
                        name="attending"
                        value="yes"
                        checked={formData.attending === 'yes'}
                        onChange={handleChange}
                        className="hidden peer"
                      />
                      <div className="px-4 py-3 rounded-xl border-2 border-gold/30 bg-white/50 backdrop-blur-sm text-center peer-checked:border-gold peer-checked:bg-gold/10 transition-all font-body">
                        Yes
                      </div>
                    </label>
                    <label className="flex-1 cursor-pointer">
                      <input
                        type="radio"
                        name="attending"
                        value="no"
                        checked={formData.attending === 'no'}
                        onChange={handleChange}
                        className="hidden peer"
                      />
                      <div className="px-4 py-3 rounded-xl border-2 border-gold/30 bg-white/50 backdrop-blur-sm text-center peer-checked:border-gold peer-checked:bg-gold/10 transition-all font-body">
                        No
                      </div>
                    </label>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55 }}
                >
                  <GoldButton type="submit" className="w-full flex items-center justify-center gap-2">
                    <Send className="w-5 h-5" />
                    Send RSVP
                  </GoldButton>
                </motion.div>
              </motion.form>
            )}
          </AnimatePresence>
        </GlassCard>
      </div>
    </section>
  )
}

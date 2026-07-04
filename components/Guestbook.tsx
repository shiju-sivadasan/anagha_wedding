'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { MessageSquare, Send, Heart, Star } from 'lucide-react'
import GlassCard from './GlassCard'

interface Message {
  id: number
  name: string
  message: string
  date: string
}

export default function Guestbook() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      name: 'Priya Sharma',
      message: 'Congratulations to the beautiful couple! Wishing you a lifetime of love and happiness.',
      date: 'July 2025',
    },
    {
      id: 2,
      name: 'Rahul Mehta',
      message: 'So happy for both of you! May your journey together be filled with joy and wonderful memories.',
      date: 'July 2025',
    },
  ])
  const [formData, setFormData] = useState({ name: '', message: '' })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.message) {
      const newMessage: Message = {
        id: Date.now(),
        name: formData.name,
        message: formData.message,
        date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      }
      setMessages([newMessage, ...messages])
      setFormData({ name: '', message: '' })
      setIsSubmitted(true)
      setTimeout(() => setIsSubmitted(false), 3000)
    }
  }

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-champagne/30 to-ivory" />
      
      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mb-4"
          >
            <MessageSquare className="w-16 h-16 mx-auto text-gold" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-script text-gold-dark mb-4">
            Guestbook & Blessings
          </h2>
          <p className="font-body text-gray-600 text-lg">
            Leave your heartfelt wishes for Anagha & Kiran
          </p>
        </motion.div>

        {/* Message Form */}
        <GlassCard className="mb-12">
          <AnimatePresence mode="wait">
            {isSubmitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-center py-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="mb-4"
                >
                  <Heart className="w-16 h-16 mx-auto text-rose-gold fill-rose-gold" />
                </motion.div>
                <h3 className="text-2xl font-script text-gold-dark mb-2">
                  Thank You!
                </h3>
                <p className="font-body text-gray-600">
                  Your blessing has been shared with Anagha & Kiran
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
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gold/30 bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all font-body"
                    placeholder="Enter your name"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <label className="block font-body text-gray-700 mb-2 font-medium">
                    Your Message
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-gold/30 bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all font-body resize-none"
                    placeholder="Write your heartfelt message..."
                  />
                </motion.div>

                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="w-full gold-button flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Send Blessings
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </GlassCard>

        {/* Messages Display */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 mb-6"
          >
            <Star className="w-5 h-5 text-gold" />
            <h3 className="font-body text-xl font-semibold text-gold-dark">
              Recent Blessings
            </h3>
            <Star className="w-5 h-5 text-gold" />
          </motion.div>

          {messages.map((msg, index) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-white font-script text-xl">
                  {msg.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-body font-semibold text-gray-800">
                      {msg.name}
                    </h4>
                    <span className="text-sm text-gray-500">•</span>
                    <span className="text-sm text-gray-500">{msg.date}</span>
                  </div>
                  <p className="font-body text-gray-600 leading-relaxed">
                    {msg.message}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

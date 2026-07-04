'use client'

import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="py-12 px-4 bg-gradient-to-b from-soft-cream to-ivory">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-2 mb-4"
        >
          <Heart className="w-5 h-5 text-rose-gold fill-rose-gold" />
          <p className="font-body text-gray-700 text-lg">
            Made with love for our beautiful beginning
          </p>
          <Heart className="w-5 h-5 text-rose-gold fill-rose-gold" />
        </motion.div>
        
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-script text-2xl text-gold-dark"
        >
          Anagha & Kiran
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 pt-6 border-t border-gold/20"
        >
          <p className="font-body text-gray-500 text-sm">
            September 12-13, 2025 • Mumbai, India
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

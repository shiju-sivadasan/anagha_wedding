'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function Hero() {
  const scrollToNext = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
  }

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-ivory via-soft-cream to-champagne" />
      
      {/* Decorative circles */}
      <motion.div
        className="absolute top-20 left-20 w-64 h-64 rounded-full bg-gold/10 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-rose-gold/10 blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-8"
        >
          <p className="font-body text-xl md:text-2xl text-gray-700 tracking-widest uppercase">
            Together With Their Families
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mb-8"
        >
          <div className="text-6xl md:text-8xl lg:text-9xl font-script text-gold-dark mb-4">
            ❤️
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-script text-gold-dark mb-2">
            Anagha
          </h1>
          <div className="text-3xl md:text-4xl lg:text-5xl font-script text-rose-gold my-4">
            &
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-script text-gold-dark mb-4">
            Kiran
          </h1>
          <div className="text-6xl md:text-8xl lg:text-9xl font-script text-gold-dark mt-4">
            ❤️
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <p className="font-body text-xl md:text-2xl text-gray-700 leading-relaxed">
            Request the pleasure of your company
            <br />
            at our Wedding Reception
          </p>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToNext}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gold-dark hover:text-gold transition-colors"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="font-body text-sm tracking-widest uppercase">Scroll Down</span>
        <ChevronDown className="w-6 h-6" />
      </motion.button>
    </section>
  )
}

'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Clock, Calendar, Hourglass, Timer } from 'lucide-react'

// Set your wedding date here
const WEDDING_DATE = new Date('2026-09-13T17:30:00')

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = WEDDING_DATE.getTime() - new Date().getTime()
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [])

  const timeUnits = [
    { label: 'Days', value: timeLeft.days, icon: Calendar },
    { label: 'Hours', value: timeLeft.hours, icon: Clock },
    { label: 'Minutes', value: timeLeft.minutes, icon: Hourglass },
    { label: 'Seconds', value: timeLeft.seconds, icon: Timer },
  ]

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-ivory to-soft-cream" />
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-script text-gold-dark mb-4">
            Counting Down to Our Special Day
          </h2>
          <p className="font-body text-gray-600 text-lg">
            Every moment brings us closer to forever
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {timeUnits.map((unit, index) => {
            const Icon = unit.icon
            return (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card p-6 md:p-8 text-center"
              >
                <Icon className="w-8 h-8 mx-auto mb-4 text-gold" />
                <motion.div
                  key={unit.value}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-4xl md:text-6xl font-script text-gold-dark mb-2"
                >
                  {String(unit.value).padStart(2, '0')}
                </motion.div>
                <p className="font-body text-gray-600 uppercase tracking-wider text-sm md:text-base">
                  {unit.label}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

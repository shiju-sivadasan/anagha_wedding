'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, ExternalLink } from 'lucide-react'
import GlassCard from './GlassCard'
import GoldButton from './GoldButton'

export default function ReceptionDetails() {
  const venueName = 'Gaaliyo Auditorium Pannicode'
  const address = 'Pannicode, Kerala, India'
  const date = 'September 12 & 13, 2025'
  const time = '5:30 PM onwards'
  const googleMapsUrl = 'https://maps.google.com/?q=Gaaliyo+Auditorium+Pannicode+Kerala'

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
          <h2 className="text-4xl md:text-5xl font-script text-gold-dark mb-4">
            Reception Details
          </h2>
          <p className="font-body text-gray-600 text-lg">
            Join us to celebrate our special day
          </p>
        </motion.div>

        <GlassCard className="max-w-2xl mx-auto">
          <div className="space-y-8">
            {/* Date */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex items-start gap-4"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-gold" />
              </div>
              <div>
                <h3 className="font-body text-lg font-semibold text-gold-dark mb-1">Date</h3>
                <p className="font-body text-gray-700">{date}</p>
              </div>
            </motion.div>

            {/* Time */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-start gap-4"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                <Clock className="w-6 h-6 text-gold" />
              </div>
              <div>
                <h3 className="font-body text-lg font-semibold text-gold-dark mb-1">Time</h3>
                <p className="font-body text-gray-700">{time}</p>
              </div>
            </motion.div>

            {/* Venue */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex items-start gap-4"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-gold" />
              </div>
              <div className="flex-1">
                <h3 className="font-body text-lg font-semibold text-gold-dark mb-1">Venue</h3>
                <p className="font-body text-gray-700 mb-1">{venueName}</p>
                <p className="font-body text-gray-600 text-sm">{address}</p>
              </div>
            </motion.div>

            {/* Google Maps Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-4"
            >
              <GoldButton href={googleMapsUrl} className="w-full flex items-center justify-center gap-2">
                <ExternalLink className="w-5 h-5" />
                View on Google Maps
              </GoldButton>
            </motion.div>
          </div>
        </GlassCard>
      </div>
    </section>
  )
}

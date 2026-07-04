'use client'

import { motion } from 'framer-motion'
import { Users, Utensils, Camera, Music, Heart } from 'lucide-react'

const events = [
  {
    day: 'September 12',
    time: '5:30 PM',
    title: 'Guest Arrival',
    icon: Users,
    description: 'Welcome drinks and refreshments',
  },
  {
    day: 'September 12',
    time: '6:00 PM',
    title: 'Welcome Ceremony',
    icon: Music,
    description: 'Grand entrance of Anagha & Kiran',
  },
  {
    day: 'September 12',
    time: '6:30 PM',
    title: 'Dinner Begins',
    icon: Utensils,
    description: 'Gourmet dinner service',
  },
  {
    day: 'September 12',
    time: '8:00 PM',
    title: 'Dance & Celebration',
    icon: Music,
    description: 'Music, dancing, and festivities',
  },
  {
    day: 'September 13',
    time: '5:30 PM',
    title: 'Evening Reception',
    icon: Utensils,
    description: 'Dinner with family and friends',
  },
  {
    day: 'September 13',
    time: '7:00 PM',
    title: 'Photography Session',
    icon: Camera,
    description: 'Capture beautiful memories together',
  },
  {
    day: 'September 13',
    time: '9:00 PM',
    title: 'Farewell Ceremony',
    icon: Heart,
    description: 'Blessings and goodbyes',
  },
]

export default function EventTimeline() {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-ivory to-soft-cream" />
      
      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-script text-gold-dark mb-4">
            Event Timeline
          </h2>
          <p className="font-body text-gray-600 text-lg">
            A evening filled with love and celebration
          </p>
        </motion.div>

        <div className="space-y-6">
          {events.map((event, index) => {
            const Icon = event.icon
            return (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card p-6 flex items-center gap-6"
              >
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-body text-rose-gold uppercase tracking-wider mb-1">
                    {event.day}
                  </div>
                  <div className="text-2xl font-script text-gold-dark mb-1">
                    {event.time}
                  </div>
                  <h3 className="font-body text-xl font-semibold text-gray-800 mb-1">
                    {event.title}
                  </h3>
                  <p className="font-body text-gray-600">
                    {event.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

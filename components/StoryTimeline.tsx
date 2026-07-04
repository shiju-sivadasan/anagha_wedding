'use client'

import { motion } from 'framer-motion'
import { Sparkles, Heart, Circle, PartyPopper } from 'lucide-react'

const stories = [
  {
    icon: Sparkles,
    title: 'First Meeting',
    date: 'January 2020',
    description: 'Our eyes met for the first time, and we knew something special was beginning.',
  },
  {
    icon: Heart,
    title: 'Falling in Love',
    date: 'June 2020',
    description: 'What started as friendship blossomed into a beautiful love story between Anagha and Kiran.',
  },
  {
    icon: Circle,
    title: 'Engagement',
    date: 'December 2023',
    description: 'On a magical evening, Kiran asked, and Anagha said yes forever.',
  },
  {
    icon: PartyPopper,
    title: 'Wedding Reception',
    date: 'September 12-13, 2025',
    description: 'Join us to celebrate our new journey together!',
  },
]

export default function StoryTimeline() {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-soft-cream to-champagne/30" />
      
      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-script text-gold-dark mb-4">
            Our Love Story
          </h2>
          <p className="font-body text-gray-600 text-lg">
            A journey of love, laughter, and beautiful memories
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-gold via-gold-light to-gold-dark" />

          {stories.map((story, index) => {
            const Icon = story.icon
            const isLeft = index % 2 === 0

            return (
              <motion.div
                key={story.title}
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex items-center mb-12 ${isLeft ? 'justify-start' : 'justify-end'}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-gold border-4 border-white shadow-lg z-10" />

                {/* Content card */}
                <div className={`w-full md:w-5/12 ${isLeft ? 'pr-8 md:pr-12 text-right' : 'pl-8 md:pl-12 text-left'}`}>
                  <div className="glass-card p-6">
                    <div className={`flex items-center gap-3 mb-3 ${isLeft ? 'justify-end' : 'justify-start'}`}>
                      <Icon className="w-6 h-6 text-gold" />
                      <span className="font-body text-sm text-rose-gold uppercase tracking-wider">
                        {story.date}
                      </span>
                    </div>
                    <h3 className="text-2xl font-script text-gold-dark mb-2">
                      {story.title}
                    </h3>
                    <p className="font-body text-gray-600 leading-relaxed">
                      {story.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

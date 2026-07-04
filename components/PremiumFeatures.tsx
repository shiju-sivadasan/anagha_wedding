'use client'

import { motion } from 'framer-motion'
import { MessageCircle, Calendar as CalendarIcon, Share2, Copy, QrCode, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import GoldButton from './GoldButton'

export default function PremiumFeatures() {
  const [copied, setCopied] = useState(false)

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Anagha & Kiran - Wedding Reception',
          text: 'Join us for our wedding reception on September 12-13, 2025!',
          url: window.location.href,
        })
      } catch (err) {
        console.log('Share failed:', err)
      }
    }
  }

  const downloadCalendar = () => {
    const icsContent = `
BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
DTSTART:20250912T173000
DTEND:20250912T223000
SUMMARY:Anagha & Kiran Wedding Reception - Day 1
DESCRIPTION:Join us for the wedding reception of Anagha and Kiran - Day 1
LOCATION:Gaaliyo Auditorium Pannicode, Pannicode, Kerala, India
END:VEVENT
BEGIN:VEVENT
DTSTART:20250913T173000
DTEND:20250913T223000
SUMMARY:Anagha & Kiran Wedding Reception - Day 2
DESCRIPTION:Join us for the wedding reception of Anagha and Kiran - Day 2
LOCATION:Gaaliyo Auditorium Pannicode, Pannicode, Kerala, India
END:VEVENT
END:VCALENDAR
    `.trim()

    const blob = new Blob([icsContent], { type: 'text/calendar' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'anagha-kiran-wedding.ics'
    a.click()
    URL.revokeObjectURL(url)
  }

  const whatsappMessage = encodeURIComponent(
    'You are invited to Anagha & Kiran\'s Wedding Reception on September 12-13, 2025! View the invitation here: ' + window.location.href
  )

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-soft-cream to-champagne/30" />
      
      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-script text-gold-dark mb-4">
            Share The Joy
          </h2>
          <p className="font-body text-gray-600 text-lg">
            Help us spread the love
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <GoldButton
              href={`https://wa.me/?text=${whatsappMessage}`}
              className="w-full flex flex-col items-center gap-2 py-6"
            >
              <MessageCircle className="w-6 h-6" />
              <span className="text-sm">WhatsApp</span>
            </GoldButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <button
              onClick={downloadCalendar}
              className="gold-button w-full flex flex-col items-center gap-2 py-6"
            >
              <CalendarIcon className="w-6 h-6" />
              <span className="text-sm">Calendar</span>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <button
              onClick={handleShare}
              className="gold-button w-full flex flex-col items-center gap-2 py-6"
            >
              <Share2 className="w-6 h-6" />
              <span className="text-sm">Share</span>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <button
              onClick={handleCopyLink}
              className="gold-button w-full flex flex-col items-center gap-2 py-6 relative"
            >
              {copied ? (
                <>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 bg-emerald text-white text-xs px-2 py-1 rounded-full"
                  >
                    Copied!
                  </motion.div>
                  <CheckCircle2 className="w-6 h-6" />
                </>
              ) : (
                <Copy className="w-6 h-6" />
              )}
              <span className="text-sm">Copy Link</span>
            </button>
          </motion.div>
        </div>

        {/* QR Code Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="glass-card inline-block p-8">
            <QrCode className="w-12 h-12 mx-auto mb-4 text-gold" />
            <h3 className="font-body text-lg font-semibold text-gold-dark mb-2">
              Scan to Share
            </h3>
            <p className="font-body text-gray-600 text-sm mb-4">
              Share this invitation with a QR code
            </p>
            <div className="bg-white p-4 rounded-xl inline-block">
              <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center">
                <QrCode className="w-24 h-24 text-gray-400" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

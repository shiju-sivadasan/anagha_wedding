'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function BackgroundEffects() {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 })
  const [petals, setPetals] = useState<Array<{ id: number; left: number; delay: number; duration: number }>>([])
  const [sparkles, setSparkles] = useState<Array<{ id: number; left: number; top: number; delay: number }>>([])

  useEffect(() => {
    // Generate flower petals
    const newPetals = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 10,
      duration: 10 + Math.random() * 10,
    }))
    setPetals(newPetals)

    // Generate sparkles
    const newSparkles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 5,
    }))
    setSparkles(newSparkles)

    // Cursor glow effect
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <>
      {/* Cursor glow */}
      <motion.div
        className="cursor-glow"
        animate={{
          x: cursorPosition.x,
          y: cursorPosition.y,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 200 }}
      />

      {/* Flower petals */}
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="petal text-rose-gold-light opacity-60"
          style={{
            left: `${petal.left}%`,
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
          }}
        >
          🌸
        </motion.div>
      ))}

      {/* Golden sparkles */}
      {sparkles.map((sparkle) => (
        <motion.div
          key={sparkle.id}
          className="sparkle text-gold text-xl"
          style={{
            left: `${sparkle.left}%`,
            top: `${sparkle.top}%`,
            animationDelay: `${sparkle.delay}s`,
          }}
        >
          ✨
        </motion.div>
      ))}
    </>
  )
}

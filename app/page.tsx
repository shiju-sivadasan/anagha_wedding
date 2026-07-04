'use client'

import { useState, useEffect } from 'react'
import LoadingScreen from '@/components/LoadingScreen'
import BackgroundEffects from '@/components/BackgroundEffects'
import ScrollProgress from '@/components/ScrollProgress'
import Hero from '@/components/Hero'
import Countdown from '@/components/Countdown'
import StoryTimeline from '@/components/StoryTimeline'
import ReceptionDetails from '@/components/ReceptionDetails'
import EventTimeline from '@/components/EventTimeline'
import PhotoGallery from '@/components/PhotoGallery'
import Blessings from '@/components/Blessings'
import Guestbook from '@/components/Guestbook'
import RSVP from '@/components/RSVP'
import PremiumFeatures from '@/components/PremiumFeatures'
import MusicPlayer from '@/components/MusicPlayer'
import Footer from '@/components/Footer'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <>
      <LoadingScreen onComplete={() => setIsLoading(false)} />
      
      {!isLoading && (
        <div className="min-h-screen scroll-smooth">
          <BackgroundEffects />
          <ScrollProgress />
          
          <main>
            <Hero />
            <Countdown />
            <StoryTimeline />
            <ReceptionDetails />
            <EventTimeline />
            <PhotoGallery />
            <Blessings />
            <Guestbook />
            <RSVP />
            <PremiumFeatures />
          </main>
          
          <Footer />
          <MusicPlayer />
        </div>
      )}
    </>
  )
}

# Aiswarya & Rahul - Wedding Reception Invitation

A premium, luxurious single-page wedding reception invitation website with modern cinematic design.

## Features

- **Elegant Hero Section** - Full-screen cinematic background with animated text
- **Live Countdown Timer** - Days, hours, minutes, seconds until the wedding
- **Story Timeline** - Beautiful timeline of the couple's journey
- **Reception Details** - Premium glass card with venue information
- **Event Timeline** - Schedule of events with icons
- **Photo Gallery** - Masonry grid with lightbox preview
- **Blessings Section** - Elegant quote section
- **RSVP Form** - Modern form with validation and success animation
- **Premium Features**:
  - WhatsApp sharing
  - Google Maps integration
  - Calendar event download (.ics)
  - Share invitation
  - Copy invitation link
  - QR code for invitation
- **Background Effects**:
  - Floating flower petals
  - Golden sparkles
  - Cursor glow effect
  - Scroll progress indicator
- **Music Player** - Floating button with soft wedding melody
- **Premium Animations**:
  - Framer Motion animations
  - Smooth page transitions
  - Glass hover effects
  - Button ripple effects
  - Luxury loading animation

## Tech Stack

- **Next.js 14** - React framework
- **React 18** - UI library
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **TypeScript** - Type safety

## Color Palette

- Ivory White (#FFFFF0)
- Champagne Gold (#F7E7CE)
- Soft Cream (#FFFDD0)
- Rose Gold (#B76E79)
- Deep Emerald Green (#046307)

## Typography

- **Headings**: Great Vibes (Script font)
- **Body**: Cormorant Garamond (Serif)
- **Sans**: Poppins (Sans-serif)

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Customization

### Update Wedding Details

Edit the following files to customize:

1. **Wedding Date**: Update `WEDDING_DATE` in `components/Countdown.tsx`
2. **Venue Details**: Update in `components/ReceptionDetails.tsx`
3. **Event Timeline**: Update in `components/EventTimeline.tsx`
4. **Story Timeline**: Update in `components/StoryTimeline.tsx`
5. **Couple Names**: Update in `components/Hero.tsx`
6. **Photos**: Replace image URLs in `components/PhotoGallery.tsx`

### Add Music

Place your wedding music file as `public/wedding-music.mp3`

## Deployment

This site can be deployed to:
- Vercel (recommended for Next.js)
- Netlify
- Any Node.js hosting platform

## License

Created with ❤️ for Aiswarya & Rahul's special day.

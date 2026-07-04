import type { Metadata } from 'next'
import { Great_Vibes, Cormorant_Garamond, Poppins } from 'next/font/google'
import './globals.css'

const greatVibes = Great_Vibes({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-script',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Anagha & Kiran - Wedding Reception',
  description: 'Join us for the wedding reception of Anagha and Kiran on September 12-13, 2025',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${greatVibes.variable} ${cormorant.variable} ${poppins.variable} font-body bg-ivory`}>
        {children}
      </body>
    </html>
  )
}

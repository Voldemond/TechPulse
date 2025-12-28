import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css' // ← Make sure this line exists!

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'TechPulse - High-Signal Developer News',
  description: 'Minimalist tech news aggregator for developers',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased bg-black`}>
        {children}
      </body>
    </html>
  )
}
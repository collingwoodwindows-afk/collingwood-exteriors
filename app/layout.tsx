import type { Metadata, Viewport } from 'next'
import { Inter_Tight, Geist } from 'next/font/google'

import './globals.css'

const display = Inter_Tight({ subsets: ['latin'], variable: '--font-display' })
const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })

export const metadata: Metadata = {
  title: 'Collingwood Exteriors | Custom stonework, lighting and railings',
  description:
    'Custom natural stonework, architectural outdoor lighting and premium railings for properties in Collingwood and southern Georgian Bay.',
}

export const viewport: Viewport = {
  themeColor: '#14191c',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${geist.variable} bg-background`}>
      <body className="font-sans">
        {children}

      </body>
    </html>
  )
}

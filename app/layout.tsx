import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Kerala Ayurveda - Ashwagandha',
  description: 'Find the perfect Ashwagandha product for your wellness goals',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-ayurveda-cream">{children}</body>
    </html>
  )
}

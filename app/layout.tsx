import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'WTFlight - Flight Destination Guessing Game',
  description: 'Can you guess where flights are headed? A GeoGuessr-style game for aviation enthusiasts.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}

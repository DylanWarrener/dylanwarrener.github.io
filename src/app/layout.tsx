import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Dylan Warrener',
  description: 'Dylan Warrener, Software Engineer.',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang='en'>
      <body>{children}</body>
    </html>
  )
}

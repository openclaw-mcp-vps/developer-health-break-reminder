import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DevBreak — Smart Break Reminders for Developers',
  description: 'Uses webcam and IDE activity to detect coding intensity and poor posture, suggesting personalized break activities for software developers.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f0f47db3-4977-44c8-a684-0a118c25583a"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}

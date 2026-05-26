import type { Metadata } from 'next'
import { DM_Sans, Inter } from 'next/font/google'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['400', '500', '700', '800', '900'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600'],
})

export const metadata: Metadata = {
  title: 'Podrezávanie domov Topoľčany & okolie | AK Hydroizol',
  description: 'Hydroizolácia základov existujúcich stavieb. 20 rokov skúseností, 10-ročná záruka. Bezplatná obhliadka do 24h. Topoľčany, Partizánske, Trenčín, Nitra.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sk" className={`${dmSans.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  )
}

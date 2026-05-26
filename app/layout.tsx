import type { Metadata } from 'next'
import { DM_Sans, Inter } from 'next/font/google'
import './globals.css'
import { buildLocalBusiness, buildHowTo, buildService } from '@/lib/jsonld'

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
  title: {
    default: 'Podrezávanie domov Topoľčany & okolie | AK Hydroizol',
    template: '%s | AK Hydroizol',
  },
  description: 'Hydroizolácia základov existujúcich stavieb. 20 rokov skúseností, 10-ročná záruka. Bezplatná obhliadka do 24h. Topoľčany, Partizánske, Trenčín, Nitra.',
  keywords: ['podrezávanie domov', 'hydroizolácia základov', 'podrezávanie Topoľčany', 'podrezávanie Partizánske', 'vlhké základy riešenie'],
  openGraph: {
    title: 'AK Hydroizol — Podrezávanie domov',
    description: 'Hydroizolácia základov existujúcich stavieb. 20 rokov skúseností.',
    url: 'https://akhydroizol.sk',
    siteName: 'AK Hydroizol',
    locale: 'sk_SK',
    type: 'website',
  },
  alternates: { canonical: 'https://akhydroizol.sk' },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schemas = [buildLocalBusiness(), buildHowTo(), buildService()]

  return (
    <html lang="sk" className={`${dmSans.variable} ${inter.variable}`}>
      <head>
        {schemas.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: `history.scrollRestoration = 'manual'; window.scrollTo(0, 0);` }} />
        {children}
      </body>
    </html>
  )
}

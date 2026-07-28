import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Baloo_2, Nunito } from 'next/font/google'
import './globals.css'

const nunito = Nunito({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-nunito',
  display: 'swap',
})

const baloo = Baloo_2({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-baloo',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Patim Cepte — Patinin ihtiyacı artık cepte!',
  description:
    'Petshop siparişi, veteriner randevusu, pet kuaför, pet oteli ve eğitim merkezi randevuları tek uygulamada. Patim Cepte çok yakında hizmetinizde!',
  generator: 'v0.app',
  keywords: [
    'patim cepte',
    'patisepeti',
    'petshop',
    'veteriner randevusu',
    'pet kuaför',
    'pet oteli',
    'evcil hayvan uygulaması',
  ],
  openGraph: {
    title: 'Patim Cepte — Patinin ihtiyacı artık cepte!',
    description:
      'Evcil dostların için aradığın her şey tek uygulamada. Çok yakında hizmetinizde!',
    type: 'website',
    locale: 'tr_TR',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fff7ed' },
    { media: '(prefers-color-scheme: dark)', color: '#211a14' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="tr" className={`bg-background ${nunito.variable} ${baloo.variable}`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

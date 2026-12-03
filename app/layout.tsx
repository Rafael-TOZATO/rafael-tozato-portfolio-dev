import { Analytics } from '@vercel/analytics/react'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const siteUrl = 'https://rafael-tozato-hub.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Rafael Tozato | Hub Profissional',
    template: '%s | Rafael Tozato',
  },
  applicationName: 'Rafael Tozato | Hub Profissional',
  description: 'Hub profissional de Rafael Ornelas Tozato: Garantia da Qualidade, Qualidade Industrial 4.0, Governança 4.0, Engenharia de Software, Dados, BI e Inteligência Artificial aplicada.',
  keywords: [
    'Rafael Tozato',
    'Garantia da Qualidade',
    'Qualidade Industrial 4.0',
    'Governança 4.0',
    'Engenharia de Software',
    'Engenharia de Dados',
    'Business Intelligence',
    'Inteligência Artificial aplicada',
    'Automação de processos',
  ],
  authors: [{ name: 'Rafael Ornelas Tozato' }],
  creator: 'Rafael Ornelas Tozato',
  publisher: 'Rafael Ornelas Tozato',
  generator: 'Next.js',
  manifest: '/manifest.json',
  icons: {
    icon: '/banner-portfolio-retrospectiva.png',
    apple: '/apple-icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: siteUrl,
    siteName: 'Rafael Tozato | Hub Profissional',
    title: 'Rafael Tozato | Hub Profissional',
    description: 'Qualidade Industrial 4.0, Governança, Engenharia de Software, Dados e IA aplicada.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rafael Tozato | Hub Profissional',
    description: 'Hub profissional de Qualidade 4.0, Governança, Software, Dados e IA aplicada.',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#071114',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

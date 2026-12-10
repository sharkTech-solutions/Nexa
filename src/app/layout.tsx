import type { Metadata, Viewport } from 'next';
import './globals.css';
import Header from '@/components/Header';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { SITE_METADATA } from '@/lib/constants';

export const viewport: Viewport = {
  themeColor: '#080B11',
  width: 'device-width',
  initialScale: 1,
};

const shareImage = {
  url: '/og-nexa.png',
  width: 1200,
  height: 630,
  alt: 'Nexa Digital: ajude seus clientes a encontrar sua empresa e pedir um orçamento.',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_METADATA.siteUrl),
  title: {
    default: SITE_METADATA.title,
    template: `%s | ${SITE_METADATA.name}`,
  },
  description: SITE_METADATA.description,
  keywords: SITE_METADATA.keywords,
  authors: [{ name: SITE_METADATA.name, url: SITE_METADATA.siteUrl }],
  creator: SITE_METADATA.name,
  publisher: SITE_METADATA.name,
  formatDetection: { email: false, address: false, telephone: false },
  alternates: { canonical: '/' },
  openGraph: {
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    url: '/',
    siteName: SITE_METADATA.name,
    locale: 'pt_BR',
    type: 'website',
    images: [shareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    images: [shareImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        <StructuredData />
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <Header />
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from 'next';
import { Archivo, DM_Sans, JetBrains_Mono } from 'next/font/google';
import { getSiteUrl } from '@/lib/site-url';
import './globals.css';

const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const siteUrl = getSiteUrl();
const pageTitle = 'Creative Monk — Digital Marketing & Branding Agency';
const pageDescription =
  'Creative strategies, branding, web development, SEO, and performance marketing in Chandigarh. Book a free consultation with Creative Monk today.';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FAFAFA',
};

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [{ url: '/assets/icon.png', type: 'image/png', sizes: '512x512' }],
    shortcut: ['/assets/icon.png'],
    apple: [{ url: '/assets/icon.png', type: 'image/png', sizes: '512x512' }],
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: '/',
    siteName: 'Creative Monk',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/assets/logo-cm-light.png',
        width: 480,
        height: 132,
        alt: 'Creative Monk — Digital Marketing & Branding Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    images: ['/assets/logo-cm-light.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivo.variable} ${dmSans.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#FAFAFA] text-[#0F0F0F] font-sans antialiased selection:bg-[#FF4D00] selection:text-[#0F0F0F] overflow-x-clip"
      >
        {children}
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { ToastProvider } from '@/components/ui/ToastProvider';
import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/ui/Footer';
import { GsapMotionProvider } from '@/components/motion/GsapMotionProvider';
import { SITE_META } from '@/data/telemetry-registry';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#0B1120',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_META.canonicalBase),
  applicationName: 'Arithmo-Edge Telemetry Hub',
  category: 'Education & Competitive Mathematics',
  creator: 'Rayaan Tasnim & Jalees Habib',
  publisher: 'Olympiad Edge',
  referrer: 'origin-when-cross-origin',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  title: {
    default: 'Arithmo-Edge: 20-ELO Rating Telemetry Hub | Olympiad Edge',
    template: '%s | Arithmo-Edge',
  },
  description:
    'Foundational enterprise architecture and real-time non-monotonic 20-ELO rating telemetry console for Arithmo-Edge, powered by Olympiad Edge. Staged Rollout: V1.0 (Dec 16–19, 2026) launches Core Portal (#00), Public Standings (#07), and Mixed Olympiad (#05) General Mode (TRK-05, Seed 200); Dec 20 unlocks Expert Mode (TRK-10, Seed 0) & Arithmo Forge (#10); Dec 21–22 BdMO Special Warm-Up runs Mixed-only; Mid-Jan – Mar 2027 unlocks Arenas #01–#04 sequentially alongside Weighted (70/30) Arena ELOs (Seed 60) and RMS Track #16 (Seed 240.00).',
  keywords: [
    'Arithmo-Edge',
    '20-ELO',
    'Rating Telemetry Hub',
    'Olympiad Edge',
    'Rayaan Tasnim',
    'Jalees Habib',
    'Core 15 Arena ELOs',
    'Weighted 70/30 Arena ELO',
    'Overall All-Rounder ELO',
    'Championship ELO 500-Baseline Calibration',
    'Dual-Layer Academy ELO',
    'Arithmo Forge Portal #10',
    'BdMO Special Warm-Up Championship',
    'HQ Merit Ladder',
    'Anti-Farm Shield',
  ],
  authors: [
    { name: 'Rayaan Tasnim', url: 'https://github.com/rayaantasnim' },
    { name: 'Jalees Habib', url: 'https://github.com/jaleeshabib' },
  ],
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
  icons: {
    icon: [
      {
        url: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/assets/img/favicon.svg`,
        type: 'image/svg+xml',
      },
      {
        url: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/assets/img/favicon.ico`,
        type: 'image/x-icon',
      },
    ],
    shortcut: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/favicon.ico`,
    apple: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/assets/img/favicon.svg`,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Arithmo-Edge Telemetry Hub',
    title: 'Arithmo-Edge: 20-ELO Rating Telemetry Hub | Olympiad Edge',
    description:
      'Real-time non-monotonic 20-ELO Rating Telemetry Hub featuring Weighted (70/30) Arena ELOs (Seed 60) and RMS Track #16 (Seed 240.00). V1.0 launches Dec 16–19 (#05 Mixed General, Portals #00/#07), unlocks Expert TRK-10 & Arithmo Forge #10 on Dec 20, hosts Dec 21–22 BdMO Special Warm-Up (Mixed-only), and unlocks #01–#04 sequentially Mid-Jan – Mar 2027.',
    url: SITE_META.canonicalBase,
    images: [
      {
        url: `${SITE_META.canonicalBase}assets/img/telemetry-hero.jpg`,
        width: 1376,
        height: 768,
        alt: 'Arithmo-Edge: 20-ELO Rating Telemetry Hub constellation architecture',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@rayaantasnim',
    creator: '@rayaantasnim',
    title: 'Arithmo-Edge: 20-ELO Rating Telemetry Hub | Olympiad Edge',
    description:
      'Explore all 20 non-monotonic ELO tracks with Weighted (70/30) Arena ELOs (Seed 60), RMS Track #16 (Seed 240.00), Dec 16–19 V1.0 (#05 General, #00/#07), Dec 20 Expert TRK-10 & Arithmo Forge #10, Dec 21–22 BdMO Special Warm-Up, and Mid-Jan – Mar 2027 #01–#04 sequential unlock.',
    images: [
      {
        url: `${SITE_META.canonicalBase}assets/img/telemetry-hero.jpg`,
        width: 1376,
        height: 768,
        alt: 'Arithmo-Edge: 20-ELO Rating Telemetry Hub constellation architecture',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-sky-500/20 selection:text-sky-900">
        <ToastProvider>
          <GsapMotionProvider>
            <Navbar />
            <main className="min-h-[calc(100vh-64px)]">{children}</main>
            <Footer />
          </GsapMotionProvider>
        </ToastProvider>
      </body>
    </html>
  );
}

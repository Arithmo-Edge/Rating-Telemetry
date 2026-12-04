import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { ToastProvider } from '@/components/ui/ToastProvider';
import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/ui/Footer';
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
  themeColor: '#090D16',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: 'Arithmo-Edge: 20-ELO Rating Telemetry Hub | Olympiad Edge',
    template: '%s | Arithmo-Edge',
  },
  description:
    'Foundational enterprise architecture and real-time 20-ELO rating telemetry console for Arithmo-Edge, powered by Olympiad Edge. Explore all 20 deterministic ELO tracks, Dynamic System Expectation, 500-Seed Championship calibration, Dual-Layer Academy ELO, and live Composite Simulator.',
  keywords: [
    'Arithmo-Edge',
    '20-ELO',
    'Rating Telemetry Hub',
    'Olympiad Edge',
    'Rayaan Tasnim',
    'Jalees Habib',
    'Core 15 Arena ELOs',
    'Overall All-Rounder ELO',
    '500-Seed Championship',
    'Dual-Layer Academy ELO',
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
  },
  icons: {
    icon: [
      { url: '/assets/img/favicon.svg', type: 'image/svg+xml' },
      { url: '/assets/img/favicon.ico', type: 'image/x-icon' },
    ],
    shortcut: '/favicon.ico',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Arithmo-Edge Telemetry Hub',
    title: 'Arithmo-Edge: 20-ELO Rating Telemetry Hub | Olympiad Edge',
    description:
      'Real-time 20-ELO Rating Telemetry Hub, Composite All-Rounder Simulator, Dynamic System Expectation Engine, 500-Seed Calibration, and Anti-Farm Shield powered by Olympiad Edge.',
    url: SITE_META.canonicalBase,
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@rayaantasnim',
    title: 'Arithmo-Edge: 20-ELO Rating Telemetry Hub | Olympiad Edge',
    description:
      'Explore all 20 ELO tracks, 500-Seed Championship calibration, Dual-Layer Academy ELO, 5-Tier HQ Merit Ladder, and Anti-Farm Shield.',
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
      className={`dark ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#090D16] text-slate-100 antialiased selection:bg-cyan-500/30 selection:text-cyan-100">
        <ToastProvider>
          <Navbar />
          <main className="min-h-[calc(100vh-68px)]">{children}</main>
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}

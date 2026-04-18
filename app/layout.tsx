import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

export const metadata: Metadata = {
  metadataBase: new URL('https://tetherapp.co'),
  title: {
    default: 'Tether | Social accountability for focus sessions',
    template: '%s | Tether',
  },
  description:
    'Tether is a focus-session blocker with peer accountability. Start a session, your chosen partners see if you break it. Willpower fails. Your friends don\u2019t.',
  openGraph: {
    type: 'website',
    siteName: 'Tether',
    title: 'Tether | Social accountability for focus sessions',
    description:
      'Start a focus session. Your accountability partner sees if you break it.',
    url: 'https://tetherapp.co',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tether | Social accountability for focus',
    description:
      'Start a focus session. Your accountability partner sees if you break it.',
  },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-ink-950 text-ink-50">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

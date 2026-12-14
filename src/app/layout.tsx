import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import type { ReactNode } from 'react';
import { ScrollToTop } from '@/components/layout/scroll-to-top';
import { SkipLink } from '@/components/layout/skip-link';
import { site } from '@/content/site';
import './globals.css';

// The site's two typefaces, self-hosted at build time: Playfair Display for headings, Inter for text.
const display = Playfair_Display({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-playfair', display: 'swap' });
const sans = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

// Search engines are kept out until the client's real content is in and the domain is live.
// Set NEXT_PUBLIC_ALLOW_INDEXING=true in production at launch.
const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  // Stops phones from turning plain text into phone, email or map links (no click-to-call on this site).
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#fcf8f7',
};

/** Root: document, fonts and metadata only. The site layout adds the header and footer. */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${sans.variable}`}>
      <body className="min-h-dvh">
        <ScrollToTop />
        <SkipLink />
        {children}
      </body>
    </html>
  );
}

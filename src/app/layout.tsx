import type { Metadata, Viewport } from 'next';
import './globals.css';
import './accessibility.css';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { siteMetadata } from '@/lib/seo';

export const metadata: Metadata = siteMetadata;
export const viewport: Viewport = { themeColor: '#101d21', colorScheme: 'light' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}

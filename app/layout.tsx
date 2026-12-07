import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import Tracking from './components/Tracking';
import './globals.css';
import { withBase } from '@/lib/base';

// Self hosted so the page never waits on a font CDN, the same faces as markhorpatches.com:
// Sora for headings, Manrope for body text and Big Shoulders for the MARKHOR wordmark.
// The CSS variable names are kept from the template.
const archivo = localFont({ src: './fonts/sora-latin-wght-normal.woff2', weight: '100 800', variable: '--font-archivo', display: 'swap' });
const dm = localFont({ src: './fonts/manrope-latin-wght-normal.woff2', weight: '200 800', variable: '--font-dm', display: 'swap' });
const wordmark = localFont({ src: './fonts/big-shoulders-display-latin-wght-normal.woff2', weight: '100 900', variable: '--font-word', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Markhor Patches, Get a Free Quote',
  description:
    'Custom embroidered, 3D puff, PVC, woven, chenille, leather, printed and silicone patches, made in our own facility. Free artwork support and a digital proof on every order.',
  icons: { icon: withBase('/assets/logo-160.webp') },
  openGraph: { title: 'Markhor Patches, Get a Free Quote', images: [withBase('/assets/logo-og.png')] },
};

export const viewport: Viewport = { themeColor: '#081A36', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${dm.variable} ${wordmark.variable}`}
      style={
        {
          '--img-bg-light': `url(${withBase('/assets/bg-pattern-light.svg')})`,
          '--img-bg-dark': `url(${withBase('/assets/bg-pattern-dark.svg')})`,
          '--img-icons': `url(${withBase('/assets/icons-3d-sprite.svg')})`,
        } as React.CSSProperties
      }
    >
      <body>
        {children}
        <Tracking />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import localFont from 'next/font/local';
import './globals.css';

const inter = localFont({
  src: [
    { path: '../../public/assets/Inter_400Regular.woff', weight: '400' },
    { path: '../../public/assets/Inter_700Bold.woff', weight: '700' },
  ],
  variable: '--inter',
  adjustFontFallback: false,
  display: 'swap',
});

const title = 'Shubham Kumar — Web design and development';
const description =
  'Explore websites and interactive 3D projects by Shubham Kumar, from restaurant reservations and product design to a playable island adventure.';
export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL('https://portfolio.iamshubham.in/'),
  icons: { icon: '/assets/mark.svg' },
  openGraph: { title, description, type: 'website', images: ['/assets/typiq-site.webp'] },
};
export const viewport: Viewport = { themeColor: '#ffffff' };
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      className={
        inter.variable +
        ' font-sans leading-[1.55] text-ink bg-white scroll-smooth scroll-pt-8 motion-reduce:scroll-auto has-[dialog[open]]:overflow-hidden selection:text-white selection:bg-accent'
      }
      lang="en-IN"
      data-scroll-behavior="smooth"
    >
      <body
        id="top"
        className="tracking-[-.018em] antialiased [&_button]:cursor-pointer [&_button]:touch-manipulation [&_a]:touch-manipulation [&_svg]:max-w-full [&_:where(:focus-visible)]:outline-3 [&_:where(:focus-visible)]:outline-accent [&_:where(:focus-visible)]:outline-offset-[5px] motion-reduce:**:transition-none! motion-reduce:**:animate-none!"
      >
        {children}
      </body>
    </html>
  );
}

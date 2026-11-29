import type { Metadata, Viewport } from 'next';
import { fontVariables } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  title: 'ndess — digital creator / developer',
  description: 'An independent developer exploring the intersection of technology, design, and creative experimentation.',
  applicationName: 'ndess',
  openGraph: {
    title: 'ndess — digital creator / developer',
    description: 'Building digital experiences. Exploring what’s next.',
    type: 'website',
  },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#03203D', colorScheme: 'dark' };

/**
 * Runs before the body paints so scroll-reveal targets start hidden instead of
 * flashing in and then animating. Skipped entirely when reduced motion is
 * requested, which leaves the page in its final, static state.
 */
const revealBoot = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('reveal-enabled')}}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={fontVariables} suppressHydrationWarning>
    <body>
      <script dangerouslySetInnerHTML={{ __html: revealBoot }} />
      {children}
      <noscript><style>{`[data-reveal]{opacity:1!important;translate:none!important;scale:1!important;clip-path:none!important}.mask-line>span{transform:none!important}.section-head::after{transform:scaleX(1)!important}.float-text{opacity:.14!important}`}</style></noscript>
    </body>
  </html>;
}

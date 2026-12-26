import type { Metadata, Viewport } from 'next';
import { DM_Serif_Display, Poppins } from 'next/font/google';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import './globals.css';

// The two typefaces the app uses.
const dmSerif = DM_Serif_Display({ weight: '400', subsets: ['latin'], variable: '--font-dm-serif' });
const poppins = Poppins({ weight: ['400', '500', '600'], subsets: ['latin'], variable: '--font-poppins' });

const title = 'Mafely: people and events near you, matched to your hobbies';
const description =
  'Mafely is an app that shows you the people and events near you that match your hobbies, so you can make a plan and meet up. Join the waitlist for early access.';

export const metadata: Metadata = {
  metadataBase: new URL('https://mafely.com'),
  title: { default: title, template: '%s | Mafely' },
  description,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'Mafely', title, description },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#332130' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSerif.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-20 focus:rounded-full focus:bg-paper focus:px-5 focus:py-3"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

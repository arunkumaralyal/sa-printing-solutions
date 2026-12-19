import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import NoiseBackground from '@/components/ui/NoiseBackground';
import SmoothScroll from '@/components/ui/SmoothScroll';
import FloatingWidgets from '@/components/ui/FloatingWidgets';
import { initialSettings } from '@/lib/seedData';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: initialSettings.seo.metaTitle,
  description: initialSettings.seo.metaDescription,
  keywords: initialSettings.seo.keywords,
  openGraph: {
    title: initialSettings.seo.metaTitle,
    description: initialSettings.seo.metaDescription,
    images: [
      {
        url: initialSettings.seo.ogImage,
        width: 1200,
        height: 630,
        alt: 'SA Printing Solutions - Custom Printing and Gifts',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: initialSettings.seo.metaTitle,
    description: initialSettings.seo.metaDescription,
    images: [initialSettings.seo.ogImage],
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
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white relative">
        <SmoothScroll>
          <NoiseBackground />
          <FloatingWidgets />
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}

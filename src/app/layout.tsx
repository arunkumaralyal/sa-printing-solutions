import type { Metadata } from 'next';
import './globals.css';
import { initialSettings } from '@/lib/seedData';

const seo = initialSettings.seo;
export const metadata: Metadata = {
  title: seo.metaTitle,
  description: seo.metaDescription,
  keywords: seo.keywords,
  icons: {icon:'/icon.svg'},
  openGraph: { title:seo.metaTitle, description:seo.metaDescription, images:[seo.ogImage], locale:'en_IN' },
};
export default function RootLayout({children}: {children: React.ReactNode}) {
  return <html lang="en"><head><link rel="stylesheet" href="/shop.css" /></head><body>{children}</body></html>
}

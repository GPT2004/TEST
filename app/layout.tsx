// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

const SITE_URL = 'https://prowatch-series9.vercel.app'; // TODO: đổi thành domain thật sau khi deploy

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'ProWatch Series 9 - Student Offers & Deals',
  description:
    'ProWatch Series 9 - Premium smartwatch with AI, 14-day battery, AMOLED display. Discover verified student discounts & exclusive deals.',
  keywords: ['smartwatch', 'student offers', 'discounts', 'deals', 'AI', 'health tracking'],
  openGraph: {
    title: 'ProWatch Series 9',
    description: 'Your smartwatch. Worth $100,000+ in health features.',
    type: 'website',
    url: SITE_URL,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ProWatch Series 9',
    description: 'Your smartwatch. Worth $100,000+ in health features.',
    images: ['/og-image.jpg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={inter.variable}>
      <head>
        {/* Set theme trước khi React hydrate để tránh nháy sai màu (FOUC) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const saved = localStorage.getItem('theme');
                if (saved !== 'light') document.documentElement.classList.add('dark');
              } catch (e) { document.documentElement.classList.add('dark'); }
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

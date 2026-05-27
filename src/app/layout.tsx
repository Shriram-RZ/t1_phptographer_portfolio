import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SHRI — Cinematic Visual Storyteller',
  description:
    'SHRI — fashion, portrait, editorial and experimental photography. A cinematic visual storyteller working between London and New York.',
  keywords: [
    'photographer',
    'fashion photography',
    'editorial photography',
    'portrait photography',
    'cinematic photography',
    'SHRI studio',
    'London photographer',
    'New York photographer',
  ],
  authors: [{ name: 'SHRI Studio' }],
  openGraph: {
    title: 'SHRI — Cinematic Visual Storyteller',
    description:
      'Fashion, portrait, editorial and experimental photography. A cinematic visual storyteller.',
    type: 'website',
    locale: 'en_GB',
    siteName: 'SHRI Studio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SHRI — Cinematic Visual Storyteller',
    description: 'Fashion, portrait, editorial and experimental photography.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Bricolage+Grotesque:opsz,wght@12..96,200..800&family=Inter+Tight:wght@300;400;500;600&family=JetBrains+Mono:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

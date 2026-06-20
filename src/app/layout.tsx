import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Loader } from '@/components/Loader';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({ 
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'John Doe - Full Stack Developer & AI Expert',
  description: 'Professional portfolio of John Doe, a Full Stack Developer specializing in Mobile Development and Artificial Intelligence.',
  keywords: 'Full Stack Developer, Mobile Developer, AI Expert, React, Next.js, Flutter, TypeScript',
  authors: [{ name: 'John Doe' }],
  openGraph: {
    title: 'John Doe - Full Stack Developer & AI Expert',
    description: 'Professional portfolio of John Doe, a Full Stack Developer specializing in Mobile Development and Artificial Intelligence.',
    url: 'https://your-portfolio.com',
    siteName: 'John Doe Portfolio',
    images: [
      {
        url: 'https://your-portfolio.com/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'John Doe - Full Stack Developer & AI Expert',
    description: 'Professional portfolio of John Doe, a Full Stack Developer specializing in Mobile Development and Artificial Intelligence.',
    images: ['https://your-portfolio.com/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} font-inter`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Loader />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
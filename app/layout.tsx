import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatBot from '@/components/ChatBot';

export const metadata: Metadata = {
  title: 'Fiza Nazz | Full-Stack Developer & Agentic AI Specialist',
  description: 'Professional portfolio of Fiza Nazz, a results-driven Full-stack Developer and AI specialist building scalable, high-performance web applications and autonomous AI solutions.',
  keywords: ['Fiza Nazz', 'Full-Stack Developer', 'Agentic AI', 'Next.js 15', 'AI Engineer', 'Karachi Developer', 'Governor IT Initiative', 'React Native Developer'],
  authors: [{ name: 'Fiza Nazz' }],
  openGraph: {
    title: 'Fiza Nazz | Full-Stack Developer & Agentic AI Specialist',
    description: 'Explore the high-standard projects and technical expertise of Fiza Nazz in Agentic AI and Full-Stack development.',
    url: 'https://fiza-portfolio-six.vercel.app/',
    siteName: 'Fiza Nazz Portfolio',
    images: [
      {
        url: '/fiza.png',
        width: 1200,
        height: 630,
        alt: 'Fiza Nazz Portfolio Preview',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fiza Nazz | Full-Stack Developer & Agentic AI Specialist',
    description: 'Expertise in Next.js, Agentic AI, and scalable system architecture.',
    images: ['/fiza.png'],
    creator: '@FizaNazzx',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-gray-800 selection:text-white">
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <ChatBot />
        <Footer />
      </body>
    </html>
  );
}

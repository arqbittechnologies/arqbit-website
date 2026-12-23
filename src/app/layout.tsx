import type { Metadata } from 'next';
import { PageTransition } from '@/components/PageTransition';
import { ScrollEffects } from '@/components/ScrollEffects';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { WelcomeBanner } from '@/components/WelcomeBanner';
import '@/styles/style.css';
import '@/styles/animations.css';
import '@/styles/ecosystem.css';
import '@/styles/responsive.css';

export const metadata: Metadata = {
  title: 'ArQbit Technologies Pvt. Ltd. | ArQbit Quantum AI',
  description:
    "ArQbit Technologies Pvt. Ltd. (ArQbit Quantum AI) is India's evidence-led deep-tech R&D partner across Quantum Computing, AI, AI Chip Design, Post-Quantum Cryptography, Robotics & Sustainable Engineering.",
  icons: {
    icon: '/assets/icons/brand-mark.svg',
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
        <meta name="theme-color" content="#F7F7F8" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <SiteHeader />
        <WelcomeBanner />
        <main id="main-content" className="page-shell panel-stack">
          <PageTransition>{children}</PageTransition>
          <SiteFooter />
        </main>
        <ScrollEffects />
      </body>
    </html>
  );
}

'use client';

import type { Metadata } from 'next';
import { Literata, Playfair_Display } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from "@/components/ui/toaster";
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { AuthProvider } from '@/components/auth-provider';
import { usePathname } from 'next/navigation';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-playfair',
});

const literata = Literata({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-literata',
});

// This is the correct RootLayout as a server component to hold metadata
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
       <head>
        <title>KolamChitra</title>
        <meta name="description" content="Blending Tradition with Technology" />
      </head>
      <body className={cn('font-body antialiased', playfair.variable, literata.variable)}>
        <AuthProvider>
          <SiteLayout>
            {children}
          </SiteLayout>
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}

// This is the new Client Component that uses the hook
function SiteLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname === '/login') {
    return <>{children}</>;
  }

  return (
     <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </div>
  )
}

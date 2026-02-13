import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { AppHeader } from '@/components/layout/AppHeader';
import { Toaster } from '@/components/ui/sonner';
import { GlobalChat } from '@/components/layout/GlobalChat';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'GS Dashboard',
  description: 'AIOS Growth Squad Dashboard',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex h-full">
          <div className="hidden h-full md:flex md:w-72 md:flex-col md:fixed md:inset-y-0 z-80 bg-slate-900">
            <AppSidebar />
          </div>
          <main className="md:pl-72 flex flex-col w-full h-full min-h-screen bg-slate-50/50">
            <AppHeader />
            <div className="p-8 h-full">
              {children}
            </div>
          </main>
        </div>
        <Toaster />
        <GlobalChat />
      </body>
    </html>
  );
}

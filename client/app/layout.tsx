import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v13-appRouter';
import { ColorModeProvider } from '@/context/ColorModeContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Linear SaaS Platform',
  description: 'Enterprise Project Tracking Management Engine',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className} style={{ margin: 0 }}>
        <AppRouterCacheProvider>
          <ColorModeProvider>
            {children}
          </ColorModeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
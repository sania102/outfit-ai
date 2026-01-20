import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import './globals.css';

export const metadata: Metadata = {
  title: 'Outfit AI - Smart Fashion Recommendations',
  description: 'Get personalized outfit recommendations based on your body type and preferences',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="bg-light text-dark">
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AI Project Architect | Build Smarter, Ship Faster',
  description:
    'Describe your project and get an instant AI-powered blueprint with tool recommendations, cost estimates, and one-click setup. Stop researching, start building.',
  keywords: [
    'AI tools',
    'project planning',
    'developer tools',
    'tech stack',
    'startup',
    'software architecture',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-gray-950 text-gray-100 antialiased`}>
        {children}
      </body>
    </html>
  );
}

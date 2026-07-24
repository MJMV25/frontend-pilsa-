import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Pilsa - Plataforma de E-Learning',
  description:
    'Aprende habilidades digitales con los mejores cursos en línea. Excel, IA, Diseño y más — en Pilsa.',
  keywords: ['e-learning', 'cursos en línea', 'Excel', 'inteligencia artificial', 'diseño'],
  authors: [{ name: 'Pilsa' }],
  openGraph: {
    title: 'Pilsa - Plataforma de E-Learning',
    description: 'Aprende habilidades digitales con los mejores cursos en línea.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}

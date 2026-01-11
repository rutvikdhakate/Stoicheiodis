import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { SceneProvider } from '@/components/providers/SceneProvider';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  title: 'Stoicheiodis Scientia | Advanced Chemical Engineering Solutions',
  description:
    'Pioneering Chemical Engineering Company specializing in Abrasive Flow Machining (AFFM) solutions and healthcare rehabilitation for neurological & musculoskeletal conditions.',
  keywords: [
    'AFFM',
    'abrasive flow machining',
    'surface finishing',
    'deburring',
    'nanofinishing',
    'polishing',
    'neurological rehabilitation',
    'stroke recovery',
    'parkinson treatment',
    'musculoskeletal therapy',
    'chemical engineering',
    'Stoicheiodis Scientia',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-steel-950 text-white antialiased">
        <SmoothScrollProvider>
          <SceneProvider>{children}</SceneProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

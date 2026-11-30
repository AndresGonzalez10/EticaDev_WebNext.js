import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ÉticaDev — Formación en Ética y Legislación en TI',
  description: 'Plataforma educativa gratuita, interactiva y sin anuncios para el aprendizaje de ética profesional y marco legal tecnológico.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="h-full">
      <body className="min-h-full flex flex-col bg-background text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Navbar } from '@/components/navbar';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    template: '%s | roadmap.dev.br',
    default: 'roadmap.dev.br — Trilhas de carreira em tecnologia para o mercado brasileiro',
  },
  description:
    'Explore trilhas de carreira em tech, roadmaps de estudo e certificações reconhecidas no mercado brasileiro.',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://roadmap.dev.br',
    siteName: 'roadmap.dev.br',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className="flex-1">{children}</main>
          <footer className="border-t py-6 text-center text-sm text-muted-foreground">
            <p>
              Feito para quem quer entrar ou crescer em tech no Brasil.{' '}
              <span className="text-xs opacity-60">Conteúdo em PT-BR.</span>
            </p>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}

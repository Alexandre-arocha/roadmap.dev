import Link from 'next/link';
import { IconMap2 } from '@tabler/icons-react';
import { ThemeToggle } from '@/components/theme-toggle';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold text-foreground">
          <IconMap2 size={22} aria-hidden="true" />
          <span>roadmap.dev.br</span>
        </Link>

        <nav className="flex items-center gap-4">
          <Link
            href="/comparar"
            className="hidden text-sm text-muted-foreground hover:text-foreground sm:block"
          >
            Comparar
          </Link>
          <Link
            href="/certificacoes"
            className="hidden text-sm text-muted-foreground hover:text-foreground sm:block"
          >
            Certificações
          </Link>
          <Link
            href="/busca"
            className="hidden text-sm text-muted-foreground hover:text-foreground sm:block"
          >
            Buscar
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

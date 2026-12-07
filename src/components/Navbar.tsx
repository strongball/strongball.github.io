import { FileText, Globe, Moon, Sun, Terminal } from 'lucide-react';
import type { UiCopy } from '../data/i18n.ts';

interface NavbarProps {
  name: string;
  isDark: boolean;
  copy: UiCopy['nav'];
  onToggleTheme: () => void;
  onToggleLocale: () => void;
  onOpenPdfPreview: () => void;
}

export function Navbar({
  name,
  isDark,
  copy,
  onToggleTheme,
  onToggleLocale,
  onOpenPdfPreview,
}: NavbarProps) {
  const navItems = [
    { label: copy.experience, href: '#experience' },
    { label: copy.skills, href: '#skills' },
    { label: copy.projects, href: '#projects' },
    { label: copy.education, href: '#education' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-zinc-50/85 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/85 print:hidden">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2 font-mono text-sm font-medium tracking-tight text-zinc-900 dark:text-zinc-100"
        >
          <Terminal className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
          <span>{name}</span>
        </a>

        <nav className="hidden items-center gap-6 text-sm text-zinc-600 sm:flex dark:text-zinc-400">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-50"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPdfPreview}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 shadow-xs transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>{copy.pdfPreview}</span>
          </button>

          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={`Switch language to ${copy.switchToLocaleLabel}`}
            className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 shadow-xs transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{copy.switchToLocaleLabel}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? copy.toggleLight : copy.toggleDark}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 shadow-xs transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}

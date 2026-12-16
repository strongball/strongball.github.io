import { useEffect, useState } from 'react';
import { BackgroundMotif } from './components/BackgroundMotif.tsx';
import { EducationSection } from './components/EducationSection.tsx';
import { ExperienceSection } from './components/ExperienceSection.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { Navbar } from './components/Navbar.tsx';
import { PdfPreviewPage } from './components/PdfPreviewPage.tsx';
import { ProjectsSection } from './components/ProjectsSection.tsx';
import { Reveal } from './components/Reveal.tsx';
import { SkillsSection } from './components/SkillsSection.tsx';
import { parseLocale, uiCopy } from './data/i18n.ts';
import type { Locale } from './data/i18n.ts';
import { resumes } from './data/resume.ts';

const currentYear = new Date().getFullYear();

function getInitialDark(): boolean {
  if (typeof document === 'undefined') {
    return false;
  }
  return document.documentElement.classList.contains('dark');
}

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') {
    return 'zh';
  }
  const params = new URLSearchParams(window.location.search);
  const fromQuery = params.get('lang');
  if (fromQuery === 'en' || fromQuery === 'zh') {
    return fromQuery;
  }
  return parseLocale(localStorage.getItem('locale'));
}

function isPdfHash(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  return window.location.hash === '#pdf';
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(getInitialDark);
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [showPdfPage, setShowPdfPage] = useState<boolean>(isPdfHash);

  const copy = uiCopy[locale];
  const { data: resumeData, raw: resumeMarkdown } = resumes[locale];

  useEffect(() => {
    document.documentElement.lang = copy.htmlLang;
    document.title =
      resumeData.profile.englishName && resumeData.profile.englishName !== resumeData.profile.name
        ? `${resumeData.profile.name} (${resumeData.profile.englishName}) — Resume`
        : `${resumeData.profile.name} — Resume`;
  }, [copy.htmlLang, resumeData.profile.englishName, resumeData.profile.name]);

  useEffect(() => {
    const handleHashChange = () => {
      setShowPdfPage(window.location.hash === '#pdf');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleToggleLocale = () => {
    setLocale((prev) => {
      const next: Locale = prev === 'zh' ? 'en' : 'zh';
      localStorage.setItem('locale', next);
      const url = new URL(window.location.href);
      if (next === 'en') {
        url.searchParams.set('lang', 'en');
      } else {
        url.searchParams.delete('lang');
      }
      window.history.replaceState(null, '', url.toString());
      return next;
    });
  };

  const handleOpenPdfPreview = () => {
    window.location.hash = '#pdf';
    setShowPdfPage(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleBackToSite = () => {
    window.location.hash = '';
    setShowPdfPage(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      localStorage.setItem('theme', next ? 'dark' : 'light');
      return next;
    });
  };

  if (showPdfPage) {
    return (
      <PdfPreviewPage
        data={resumeData}
        rawMarkdown={resumeMarkdown}
        copy={copy}
        onBack={handleBackToSite}
        onToggleLocale={handleToggleLocale}
      />
    );
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-zinc-100 text-zinc-900 transition-colors dark:bg-zinc-950 dark:text-zinc-100 print:min-h-0 print:bg-white print:text-zinc-900">
      <BackgroundMotif />
      <Navbar
        name={resumeData.profile.englishName || resumeData.profile.name}
        isDark={isDark}
        copy={copy.nav}
        onToggleTheme={handleToggleTheme}
        onToggleLocale={handleToggleLocale}
        onOpenPdfPreview={handleOpenPdfPreview}
      />

      <main className="relative z-10 mx-auto max-w-5xl px-4 pb-16 sm:px-6 print:max-w-none print:px-0 print:pb-0">
        <HeroSection
          profile={resumeData.profile}
          copy={copy.hero}
          onOpenPdfPreview={handleOpenPdfPreview}
        />
        <Reveal>
          <ExperienceSection items={resumeData.experience} title={copy.sections.experience} />
        </Reveal>
        <Reveal delayMs={60}>
          <SkillsSection
            groups={resumeData.skills}
            languages={resumeData.languages}
            title={copy.sections.skills}
            languagesLabel={copy.sections.languagesLabel}
          />
        </Reveal>
        <Reveal delayMs={60}>
          <ProjectsSection items={resumeData.projects} title={copy.sections.projects} />
        </Reveal>
        <Reveal delayMs={60}>
          <EducationSection items={resumeData.education} title={copy.sections.education} />
        </Reveal>
      </main>

      <footer className="relative z-10 border-t border-zinc-200 py-8 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-500 print:hidden">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
          <span>
            {resumeData.profile.name}
            {resumeData.profile.englishName &&
            resumeData.profile.englishName !== resumeData.profile.name
              ? ` (${resumeData.profile.englishName})`
              : ''}{' '}
            · {currentYear}
          </span>
          <button
            type="button"
            onClick={handleOpenPdfPreview}
            className="cursor-pointer font-medium text-zinc-600 underline-offset-4 hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            {copy.footer.switchToPdf}
          </button>
        </div>
      </footer>
    </div>
  );
}

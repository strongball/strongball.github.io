import { useEffect, useState } from 'react';
import { EducationSection } from './components/EducationSection.tsx';
import { ExperienceSection } from './components/ExperienceSection.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { Navbar } from './components/Navbar.tsx';
import { PdfPreviewPage } from './components/PdfPreviewPage.tsx';
import { ProjectsSection } from './components/ProjectsSection.tsx';
import { SkillsSection } from './components/SkillsSection.tsx';
import { resumeData, resumeMarkdown } from './data/resume.ts';

const currentYear = new Date().getFullYear();

function getInitialDark(): boolean {
  if (typeof document === 'undefined') {
    return false;
  }
  return document.documentElement.classList.contains('dark');
}

function isPdfHash(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  return window.location.hash === '#pdf';
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(getInitialDark);
  const [showPdfPage, setShowPdfPage] = useState<boolean>(isPdfHash);

  useEffect(() => {
    document.title = `${resumeData.profile.name} (${resumeData.profile.englishName}) — Resume`;
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setShowPdfPage(window.location.hash === '#pdf');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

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
      <PdfPreviewPage data={resumeData} rawMarkdown={resumeMarkdown} onBack={handleBackToSite} />
    );
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-zinc-50 text-zinc-900 transition-colors dark:bg-zinc-950 dark:text-zinc-100 print:min-h-0 print:bg-white print:text-zinc-900">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[420px] bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(99,102,241,0.14),transparent)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(99,102,241,0.22),transparent)] print:hidden"
      />
      <Navbar
        name={resumeData.profile.englishName}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onOpenPdfPreview={handleOpenPdfPreview}
      />

      <main className="relative z-10 mx-auto max-w-5xl px-4 pb-16 sm:px-6 print:max-w-none print:px-0 print:pb-0">
        <HeroSection profile={resumeData.profile} onOpenPdfPreview={handleOpenPdfPreview} />
        <ExperienceSection items={resumeData.experience} />
        <SkillsSection groups={resumeData.skills} languages={resumeData.languages} />
        <ProjectsSection items={resumeData.projects} />
        <EducationSection items={resumeData.education} />
      </main>

      <footer className="relative z-10 border-t border-zinc-200 py-8 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-500 print:hidden">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
          <span>
            {resumeData.profile.name} ({resumeData.profile.englishName}) · {currentYear}
          </span>
          <button
            type="button"
            onClick={handleOpenPdfPreview}
            className="cursor-pointer font-medium text-zinc-600 underline-offset-4 hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            切換至 A4 PDF 預覽與匯出頁面 →
          </button>
        </div>
      </footer>
    </div>
  );
}

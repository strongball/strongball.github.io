import { useEffect, useState } from 'react';
import { EducationSection } from './components/EducationSection.tsx';
import { ExperienceSection } from './components/ExperienceSection.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { Navbar } from './components/Navbar.tsx';
import { ProjectsSection } from './components/ProjectsSection.tsx';
import { SkillsSection } from './components/SkillsSection.tsx';
import { resumeData } from './data/resume.ts';

const currentYear = new Date().getFullYear();

function handleExportPdf() {
  window.print();
}

function getInitialDark(): boolean {
  if (typeof document === 'undefined') {
    return false;
  }
  return document.documentElement.classList.contains('dark');
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(getInitialDark);

  useEffect(() => {
    document.title = `${resumeData.profile.name} (${resumeData.profile.englishName}) — Resume`;
  }, []);

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      localStorage.setItem('theme', next ? 'dark' : 'light');
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 transition-colors dark:bg-zinc-950 dark:text-zinc-100 print:min-h-0 print:bg-white print:text-zinc-900">
      <Navbar
        name={resumeData.profile.englishName}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onExportPdf={handleExportPdf}
      />

      <main className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 print:max-w-none print:px-0 print:pb-0">
        <HeroSection profile={resumeData.profile} />
        <ExperienceSection items={resumeData.experience} />
        <ProjectsSection items={resumeData.projects} />
        <SkillsSection groups={resumeData.skills} />
        <EducationSection items={resumeData.education} />
      </main>

      <footer className="border-t border-zinc-200 py-8 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-500 print:hidden">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          Built with React 19, Vite, TypeScript, Tailwind CSS &amp; Oxc · {currentYear}
        </div>
      </footer>
    </div>
  );
}

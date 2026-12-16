import { Code2, Cpu, Globe, Languages, Layout, Server, Sparkles, Tag } from 'lucide-react';
import type { LanguageItem, SkillGroup } from '../data/resume.ts';
import { Reveal } from './Reveal.tsx';
import { SectionHeading } from './SectionHeading.tsx';

interface SkillsSectionProps {
  groups: SkillGroup[];
  languages: LanguageItem[];
  title: string;
  languagesLabel: string;
}

function getCategoryIcon(category: string, index: number) {
  const lower = category.toLowerCase();
  if (lower.includes('程式') || lower.includes('language')) {
    return Code2;
  }
  if (lower.includes('前端') || lower.includes('frontend') || lower.includes('工程化')) {
    return Layout;
  }
  if (
    lower.includes('後端') ||
    lower.includes('backend') ||
    lower.includes('infra') ||
    lower.includes('基礎設施')
  ) {
    return Server;
  }
  if (lower.includes('ai') || lower.includes('ml')) {
    return Sparkles;
  }
  return index === 0 ? Code2 : Cpu;
}

export function SkillsSection({ groups, languages, title, languagesLabel }: SkillsSectionProps) {
  return (
    <section className="py-10">
      <SectionHeading id="skills" label="02" title={title} />

      <div className="grid gap-4 sm:grid-cols-2">
        {groups.map((group, idx) => {
          const Icon = getCategoryIcon(group.category, idx);
          return (
            <Reveal key={group.category} delayMs={idx * 75} className="h-full">
              <div className="group h-full rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md dark:border-zinc-800/80 dark:bg-zinc-900/75 dark:hover:border-zinc-700">
                <div className="mb-3 flex items-center gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 dark:bg-indigo-400/10 dark:text-indigo-400">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/50 hover:bg-indigo-50/60 hover:shadow-xs dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-200 dark:hover:border-indigo-400/40 dark:hover:bg-indigo-950/40"
                    >
                      <Tag className="h-2.5 w-2.5 text-zinc-400 dark:text-zinc-500" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      {languages.length > 0 ? (
        <div className="mt-4 rounded-2xl border border-zinc-200/90 bg-white px-5 py-4 shadow-sm transition-all duration-300 hover:border-zinc-300 hover:shadow-md dark:border-zinc-800/80 dark:bg-zinc-900/75 dark:hover:border-zinc-700">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-700 dark:text-zinc-300">
            <span className="inline-flex items-center gap-2 font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
              <Languages className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
              {languagesLabel}
            </span>
            {languages.map((lang) => (
              <span key={lang.text} className="inline-flex items-center gap-1.5 text-sm">
                <Globe className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500" />
                {lang.label ? (
                  <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                    {lang.label}：
                  </strong>
                ) : null}
                {lang.text}
              </span>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}

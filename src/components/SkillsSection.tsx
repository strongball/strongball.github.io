import { Code2, Cpu, Languages, Layout } from 'lucide-react';
import type { LanguageItem, SkillGroup } from '../data/resume.ts';
import { SectionHeading } from './SectionHeading.tsx';

interface SkillsSectionProps {
  groups: SkillGroup[];
  languages: LanguageItem[];
  title: string;
  languagesLabel: string;
}

function getCategoryIcon(index: number) {
  switch (index) {
    case 0:
      return Code2;
    case 1:
      return Layout;
    default:
      return Cpu;
  }
}

export function SkillsSection({ groups, languages, title, languagesLabel }: SkillsSectionProps) {
  return (
    <section className="py-10">
      <SectionHeading id="skills" label="02" title={title} />

      <div className="grid gap-4 sm:grid-cols-3">
        {groups.map((group, idx) => {
          const Icon = getCategoryIcon(idx);
          return (
            <div
              key={group.category}
              className="rounded-2xl border border-zinc-200/80 bg-white/85 p-5 shadow-xs backdrop-blur-sm transition-all hover:border-zinc-300 hover:shadow-md dark:border-zinc-800/80 dark:bg-zinc-900/65 dark:hover:border-zinc-700"
            >
              <div className="mb-3 flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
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
                    className="rounded-lg border border-zinc-200 bg-zinc-50/80 px-2.5 py-1 font-mono text-xs text-zinc-800 transition-colors hover:border-indigo-500/40 hover:bg-indigo-500/5 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-200 dark:hover:border-indigo-400/40"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {languages.length > 0 ? (
        <div className="mt-4 rounded-2xl border border-zinc-200/80 bg-white/85 px-5 py-4 shadow-xs backdrop-blur-sm dark:border-zinc-800/80 dark:bg-zinc-900/65">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-700 dark:text-zinc-300">
            <span className="inline-flex items-center gap-2 font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
              <Languages className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
              {languagesLabel}
            </span>
            {languages.map((lang) => (
              <span key={lang.text} className="text-sm">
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

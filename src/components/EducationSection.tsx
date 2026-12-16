import { GraduationCap } from 'lucide-react';
import type { EducationItem } from '../data/resume.ts';
import { SectionHeading } from './SectionHeading.tsx';

interface EducationSectionProps {
  items: EducationItem[];
  title: string;
}

export function EducationSection({ items, title }: EducationSectionProps) {
  return (
    <section className="py-10">
      <SectionHeading id="education" label="04" title={title} />

      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((edu) => (
          <div
            key={`${edu.school}-${edu.period}`}
            className="group rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md dark:border-zinc-800/80 dark:bg-zinc-900/75 dark:hover:border-zinc-700"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 dark:bg-indigo-400/10 dark:text-indigo-400">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    {edu.school}
                  </h3>
                  <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">{edu.degree}</p>
                  {edu.details ? (
                    <p className="mt-2 rounded-lg bg-zinc-50 px-2.5 py-1.5 text-xs text-zinc-600 dark:bg-zinc-950/60 dark:text-zinc-300">
                      {edu.details}
                    </p>
                  ) : null}
                </div>
              </div>
              <span className="shrink-0 rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                {edu.period}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

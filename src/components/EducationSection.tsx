import type { EducationItem } from '../data/resume.ts';
import { SectionHeading } from './SectionHeading.tsx';

interface EducationSectionProps {
  items: EducationItem[];
}

export function EducationSection({ items }: EducationSectionProps) {
  return (
    <section className="py-8 print:py-4">
      <SectionHeading id="education" label="04" title="學歷 Education" />

      <div className="space-y-4 print:space-y-2">
        {items.map((edu) => (
          <div
            key={`${edu.school}-${edu.period}`}
            className="break-inside-avoid flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
          >
            <div>
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 print:text-sm print:text-zinc-900">
                {edu.school}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 print:text-xs print:text-zinc-700">
                {edu.degree}
              </p>
              {edu.details ? (
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 print:text-zinc-600">
                  {edu.details}
                </p>
              ) : null}
            </div>
            <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 print:text-zinc-600">
              {edu.period}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

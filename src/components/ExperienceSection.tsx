import type { ExperienceItem } from '../data/resume.ts';
import { SectionHeading } from './SectionHeading.tsx';

interface ExperienceSectionProps {
  items: ExperienceItem[];
}

export function ExperienceSection({ items }: ExperienceSectionProps) {
  return (
    <section className="py-8 print:py-4">
      <SectionHeading id="experience" label="01" title="工作經歷 Experience" />

      <div className="space-y-8 print:space-y-4">
        {items.map((item) => (
          <article
            key={`${item.company}-${item.period}`}
            className="break-inside-avoid border-l-2 border-zinc-200 pl-4 dark:border-zinc-800 print:border-zinc-300 print:pl-3"
          >
            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <div>
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 print:text-sm print:text-zinc-900">
                  {item.role}
                </h3>
                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400 print:text-xs print:text-zinc-700">
                  {item.company}
                  {item.location ? ` · ${item.location}` : ''}
                </p>
              </div>
              <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 print:text-zinc-600">
                {item.period}
              </span>
            </div>

            {item.summary ? (
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 print:mt-1 print:text-xs print:text-zinc-700">
                {item.summary}
              </p>
            ) : null}

            <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-sm text-zinc-700 dark:text-zinc-300 print:mt-1.5 print:space-y-0.5 print:text-xs print:text-zinc-800">
              {item.highlights.map((highlight) => (
                <li key={highlight} className="leading-relaxed print:leading-snug">
                  {highlight}
                </li>
              ))}
            </ul>

            <div className="mt-3 flex flex-wrap gap-1.5 print:mt-1.5">
              {item.techs.map((tech) => (
                <span
                  key={tech}
                  className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 print:border print:border-zinc-200 print:bg-transparent print:text-zinc-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

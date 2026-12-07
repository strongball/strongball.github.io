import { Building2, MapPin } from 'lucide-react';
import type { ExperienceItem } from '../data/resume.ts';
import { SectionHeading } from './SectionHeading.tsx';

interface ExperienceSectionProps {
  items: ExperienceItem[];
  title: string;
}

export function ExperienceSection({ items, title }: ExperienceSectionProps) {
  return (
    <section className="py-10">
      <SectionHeading id="experience" label="01" title={title} />

      <div className="relative space-y-6 before:absolute before:bottom-4 before:left-[7px] before:top-4 before:w-px before:bg-gradient-to-b before:from-indigo-500/60 before:via-zinc-300 before:to-transparent dark:before:via-zinc-700">
        {items.map((item, idx) => {
          const isCurrent = idx === 0;
          return (
            <article key={`${item.company}-${item.period}`} className="relative pl-7">
              <span
                className={`absolute left-0 top-6 h-3.5 w-3.5 rounded-full border-2 ${
                  isCurrent
                    ? 'border-indigo-500 bg-indigo-500/20 shadow-[0_0_0_4px_rgba(99,102,241,0.12)] dark:border-indigo-400 dark:bg-indigo-400/20'
                    : 'border-zinc-400 bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-950'
                }`}
              />

              <div className="rounded-2xl border border-zinc-200/80 bg-white/85 p-5 shadow-xs backdrop-blur-sm transition-all hover:border-zinc-300 hover:shadow-md sm:p-6 dark:border-zinc-800/80 dark:bg-zinc-900/65 dark:hover:border-zinc-700">
                <div className="flex flex-col justify-between gap-2 border-b border-zinc-100 pb-4 sm:flex-row sm:items-start dark:border-zinc-800/80">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                        {item.role}
                      </h3>
                      {isCurrent ? (
                        <span className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-300">
                          Current
                        </span>
                      ) : null}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                      <span className="inline-flex items-center gap-1.5 font-medium text-zinc-800 dark:text-zinc-200">
                        <Building2 className="h-3.5 w-3.5 text-zinc-400" />
                        {item.company}
                      </span>
                      {item.location ? (
                        <span className="inline-flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
                          <MapPin className="h-3 w-3" />
                          {item.location}
                        </span>
                      ) : null}
                    </div>
                  </div>
                  <span className="shrink-0 self-start rounded-lg bg-zinc-100 px-2.5 py-1 font-mono text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                    {item.period}
                  </span>
                </div>

                <div
                  className={`mt-4 grid gap-4 ${item.groups.length > 1 ? 'md:grid-cols-2' : 'grid-cols-1'}`}
                >
                  {item.groups.map((group, groupIdx) => (
                    <div
                      key={group.title ?? `group-${groupIdx}`}
                      className={
                        group.title && item.groups.length > 1
                          ? 'rounded-xl border border-zinc-100 bg-zinc-50/70 p-4 dark:border-zinc-800/70 dark:bg-zinc-950/40'
                          : ''
                      }
                    >
                      {group.title ? (
                        <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                          {group.title}
                        </h4>
                      ) : null}
                      <ul className="list-disc space-y-1.5 pl-4 text-sm text-zinc-700 dark:text-zinc-300">
                        {group.bullets.map((bullet) => (
                          <li key={bullet.text} className="leading-relaxed">
                            {bullet.label ? (
                              <span className="font-medium text-zinc-950 dark:text-zinc-100">
                                {bullet.label}：
                              </span>
                            ) : null}
                            {bullet.text}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {item.techs.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                    {item.techs.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

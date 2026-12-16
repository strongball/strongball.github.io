import { ArrowUpRight, Github } from 'lucide-react';
import type { ProjectItem } from '../data/resume.ts';
import { SectionHeading } from './SectionHeading.tsx';

interface ProjectsSectionProps {
  items: ProjectItem[];
  title: string;
}

export function ProjectsSection({ items, title }: ProjectsSectionProps) {
  if (items.length === 0) {
    return null;
  }

  const gridClass =
    items.length === 1
      ? 'grid gap-4 grid-cols-1 print:grid-cols-1 print:gap-3'
      : 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-3 print:gap-3';

  return (
    <section className="py-10 print:py-4">
      <SectionHeading id="projects" label="03" title={title} />

      <div className={gridClass}>
        {items.map((project) => (
          <article
            key={project.name}
            className="group break-inside-avoid flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md dark:border-zinc-800/80 dark:bg-zinc-900/75 dark:hover:border-zinc-700 print:rounded-lg print:border-zinc-300 print:bg-white print:p-3 print:shadow-none"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 print:text-sm print:text-zinc-900">
                    {project.name}
                  </h3>
                  {project.period ? (
                    <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500 print:text-zinc-500">
                      {project.period}
                    </span>
                  ) : null}
                </div>

                <div className="flex items-center gap-2 print:hidden">
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} GitHub`}
                      className="text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  ) : null}
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} Live`}
                      className="text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : null}
                </div>
              </div>

              <p className="mt-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 print:mt-1 print:text-[11px] print:text-zinc-700">
                {project.tagline}
              </p>

              <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-zinc-700 dark:text-zinc-300 print:mt-1.5 print:space-y-0.5 print:text-[11px] print:text-zinc-800">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="leading-relaxed print:leading-snug">
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 space-y-2 print:mt-2">
              <div className="flex flex-wrap gap-1.5">
                {project.techs.map((tech) => (
                  <span
                    key={tech}
                    className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 print:border print:border-zinc-200 print:bg-transparent print:text-zinc-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 print:text-zinc-600"
                >
                  <span className="truncate">{project.repoUrl.replace('https://', '')}</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 print:hidden" />
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

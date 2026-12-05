import type { SkillGroup } from '../data/resume.ts';
import { SectionHeading } from './SectionHeading.tsx';

interface SkillsSectionProps {
  groups: SkillGroup[];
}

export function SkillsSection({ groups }: SkillsSectionProps) {
  return (
    <section className="py-8 print:py-4">
      <SectionHeading id="skills" label="03" title="專業技能 Skills" />

      <div className="grid gap-6 sm:grid-cols-3 print:grid-cols-3 print:gap-4">
        {groups.map((group) => (
          <div key={group.category} className="break-inside-avoid">
            <h3 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 print:mb-1.5 print:text-zinc-700">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 print:border-zinc-300 print:bg-transparent print:px-1.5 print:py-0.5 print:text-[11px] print:text-zinc-800"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

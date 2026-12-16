import {
  Blocks,
  Bot,
  Building2,
  Calendar,
  CandlestickChart,
  CreditCard,
  Layers,
  MapPin,
  Server,
  Smartphone,
  Terminal,
} from 'lucide-react';
import type { ExperienceItem } from '../data/resume.ts';
import { Reveal } from './Reveal.tsx';
import { SectionHeading } from './SectionHeading.tsx';

function getGroupIcon(title: string) {
  const lower = title.toLowerCase();
  if (lower.includes('canvas') || lower.includes('圖表') || lower.includes('chart')) {
    return CandlestickChart;
  }
  if (lower.includes('ai') || lower.includes('llm')) {
    return Bot;
  }
  if (
    lower.includes('node') ||
    lower.includes('docker') ||
    lower.includes('k8s') ||
    lower.includes('策略')
  ) {
    return Server;
  }
  if (lower.includes('app') || lower.includes('flutter') || lower.includes('交易平台')) {
    return Smartphone;
  }
  if (
    lower.includes('共用元件') ||
    lower.includes('模組') ||
    lower.includes('component') ||
    lower.includes('module')
  ) {
    return Blocks;
  }
  if (
    lower.includes('場地') ||
    lower.includes('金流') ||
    lower.includes('booking') ||
    lower.includes('payment')
  ) {
    return CreditCard;
  }
  if (
    lower.includes('轉型') ||
    lower.includes('會員') ||
    lower.includes('graphql') ||
    lower.includes('enterprise')
  ) {
    return Layers;
  }
  return Terminal;
}

interface ExperienceSectionProps {
  items: ExperienceItem[];
  title: string;
}

export function ExperienceSection({ items, title }: ExperienceSectionProps) {
  return (
    <section className="py-10">
      <SectionHeading id="experience" label="01" title={title} />

      <div className="relative space-y-6 before:hidden before:absolute before:bottom-4 before:left-[7px] before:top-4 before:w-px before:bg-zinc-200 sm:before:block dark:before:bg-zinc-800">
        {items.map((item, idx) => {
          const isCurrent = idx === 0;
          return (
            <article key={`${item.company}-${item.period}`} className="relative sm:pl-7">
              <Reveal delayMs={idx * 70}>
                <span
                  className={`absolute left-0 top-6 hidden h-3.5 w-3.5 rounded-full border-2 sm:block ${
                    isCurrent
                      ? 'border-indigo-500 bg-indigo-500/20 shadow-[0_0_0_4px_rgba(99,102,241,0.12)] dark:border-indigo-400 dark:bg-indigo-400/20'
                      : 'border-zinc-400 bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-950'
                  }`}
                >
                  {isCurrent ? (
                    <span className="absolute -inset-1 animate-ping rounded-full bg-indigo-500/35 motion-reduce:animate-none" />
                  ) : null}
                </span>

                <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md sm:p-6 dark:border-zinc-800/80 dark:bg-zinc-900/75 dark:hover:border-zinc-700">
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
                    <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg bg-zinc-100 px-2.5 py-1 font-mono text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                      <Calendar className="h-3 w-3 text-zinc-400" />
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
                            ? 'border-t border-zinc-100 pt-4 first:border-t-0 first:pt-0 md:rounded-xl md:border md:border-zinc-200/75 md:bg-zinc-50/90 md:p-4 md:first:border md:first:pt-4 md:transition-colors md:hover:border-zinc-300/80 dark:border-zinc-800/70 md:dark:border-zinc-800/70 md:dark:bg-zinc-950/40 md:dark:hover:border-zinc-700/80'
                            : ''
                        }
                      >
                        {group.title ? (
                          <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                            {(() => {
                              const GroupIcon = getGroupIcon(group.title);
                              return <GroupIcon className="h-3.5 w-3.5 shrink-0" />;
                            })()}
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
                    <div className="mt-4 flex flex-wrap items-center gap-1.5 pt-2">
                      <Terminal className="mr-1 h-3.5 w-3.5 shrink-0 text-zinc-400 dark:text-zinc-500" />
                      {item.techs.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-zinc-200/90 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/60 hover:bg-indigo-50/70 dark:border-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-300 dark:hover:border-indigo-400/50 dark:hover:bg-indigo-950/40"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </Reveal>
            </article>
          );
        })}
      </div>
    </section>
  );
}

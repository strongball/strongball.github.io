import {
  ArrowRight,
  Bot,
  Briefcase,
  FileText,
  Github,
  Globe,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Zap,
} from 'lucide-react';
import type { UiCopy } from '../data/i18n.ts';
import type { ContactLink, ResumeData } from '../data/resume.ts';

interface HeroSectionProps {
  profile: ResumeData['profile'];
  copy: UiCopy['hero'];
  onOpenPdfPreview: () => void;
}

function ContactIcon({ type }: { type: ContactLink['type'] }) {
  switch (type) {
    case 'email':
      return <Mail className="h-3.5 w-3.5 shrink-0" />;
    case 'github':
      return <Github className="h-3.5 w-3.5 shrink-0" />;
    case 'linkedin':
      return <Linkedin className="h-3.5 w-3.5 shrink-0" />;
    case 'website':
      return <Globe className="h-3.5 w-3.5 shrink-0" />;
  }
}

export function HeroSection({ profile, copy, onOpenPdfPreview }: HeroSectionProps) {
  const highlights = [
    {
      icon: Zap,
      label: copy.highlights.canvas.label,
      value: copy.highlights.canvas.value,
      accent: 'text-amber-600 dark:text-amber-400 bg-amber-500/10',
    },
    {
      icon: Bot,
      label: copy.highlights.ai.label,
      value: copy.highlights.ai.value,
      accent: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10',
    },
    {
      icon: Layers,
      label: copy.highlights.architecture.label,
      value: copy.highlights.architecture.value,
      accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10',
    },
    {
      icon: Sparkles,
      label: copy.highlights.crossPlatform.label,
      value: copy.highlights.crossPlatform.value,
      accent: 'text-sky-600 dark:text-sky-400 bg-sky-500/10',
    },
  ];

  return (
    <section id="top" className="pb-12 pt-10 sm:pt-14">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="flex flex-col gap-5 lg:col-span-7">
          <div className="animate-hero-enter flex flex-wrap items-center gap-2.5">
            {profile.experienceYears ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">
                <span className="relative flex h-2 w-2 items-center justify-center">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                <Briefcase className="h-3 w-3" />
                <span>{profile.experienceYears}</span>
              </span>
            ) : null}
            {profile.location ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white/80 px-3 py-1 text-xs text-zinc-600 backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400">
                <MapPin className="h-3 w-3" />
                <span>{profile.location}</span>
              </span>
            ) : null}
          </div>

          <div className="animate-hero-enter" style={{ animationDelay: '80ms' }}>
            <h1 className="text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50">
              {profile.name}
              {profile.englishName && profile.englishName !== profile.name ? (
                <span className="ml-3 text-2xl font-normal text-zinc-500 sm:text-3xl dark:text-zinc-400">
                  {profile.englishName}
                </span>
              ) : null}
            </h1>
            <p className="mt-2 font-mono text-sm font-medium text-indigo-600 sm:text-base dark:text-indigo-400">
              {profile.title}
            </p>
          </div>

          <p
            className="animate-hero-enter text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300"
            style={{ animationDelay: '150ms' }}
          >
            {profile.summary}
          </p>

          <div
            className="animate-hero-enter flex flex-wrap items-center gap-2.5 pt-1"
            style={{ animationDelay: '220ms' }}
          >
            <button
              type="button"
              onClick={onOpenPdfPreview}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>{copy.viewPdf}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            {profile.contacts.map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                target={contact.type === 'email' ? undefined : '_blank'}
                rel={contact.type === 'email' ? undefined : 'noopener noreferrer'}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3 py-2 text-xs font-medium text-zinc-700 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:text-zinc-950 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-white"
              >
                <ContactIcon type={contact.type} />
                <span>{contact.value}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:col-span-5">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                style={{ animationDelay: `${120 + idx * 70}ms` }}
                className="animate-hero-enter group rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300/80 hover:shadow-md dark:border-zinc-800/80 dark:bg-zinc-900/75 dark:hover:border-indigo-500/40"
              >
                <div
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${item.accent}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <p className="mt-3 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                  {item.label}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

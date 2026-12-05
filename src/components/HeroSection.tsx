import { Github, Globe, Linkedin, Mail, MapPin } from 'lucide-react';
import type { ContactLink, ResumeData } from '../data/resume.ts';

interface HeroSectionProps {
  profile: ResumeData['profile'];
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

export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section id="top" className="pb-10 pt-8 sm:pt-12 print:pb-5 print:pt-0">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50 print:text-2xl print:text-zinc-950">
              {profile.name}
              <span className="ml-3 text-xl font-normal text-zinc-500 sm:text-2xl dark:text-zinc-400 print:text-base print:text-zinc-600">
                {profile.englishName}
              </span>
            </h1>
            <p className="mt-1.5 font-mono text-sm font-medium text-zinc-600 dark:text-zinc-400 print:mt-0.5 print:text-xs print:text-zinc-700">
              {profile.title}
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 print:text-zinc-600">
            <MapPin className="h-3.5 w-3.5" />
            <span>{profile.location}</span>
          </div>
        </div>

        <p className="max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300 print:max-w-none print:text-xs print:leading-normal print:text-zinc-700">
          {profile.summary}
        </p>

        <div className="flex flex-wrap gap-2 pt-1 print:gap-x-4 print:gap-y-1 print:pt-0">
          {profile.contacts.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.type === 'email' ? undefined : '_blank'}
              rel={contact.type === 'email' ? undefined : 'noopener noreferrer'}
              className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 print:border-0 print:bg-transparent print:p-0 print:text-zinc-700"
            >
              <ContactIcon type={contact.type} />
              <span>{contact.value}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

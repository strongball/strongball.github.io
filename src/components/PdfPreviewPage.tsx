import { ArrowLeft, Download, FileDown, Globe, Printer } from 'lucide-react';
import type { UiCopy } from '../data/i18n.ts';
import type { ResumeData } from '../data/resume.ts';

interface PdfPreviewPageProps {
  data: ResumeData;
  rawMarkdown: string;
  copy: UiCopy;
  onBack: () => void;
  onToggleLocale: () => void;
}

function handlePrint() {
  window.print();
}

export function PdfPreviewPage({
  data,
  rawMarkdown,
  copy,
  onBack,
  onToggleLocale,
}: PdfPreviewPageProps) {
  const pdfHref = `${import.meta.env.BASE_URL}${copy.pdf.pdfPath}`;
  const pdfFilename = copy.pdf.pdfDownloadName;

  const handleDownloadMarkdown = () => {
    const blob = new Blob([rawMarkdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = copy.pdf.mdFilename;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-zinc-200/75 text-zinc-900 dark:bg-zinc-900 print:min-h-0 print:bg-white">
      {/* Preview Toolbar */}
      <header className="sticky top-0 z-40 border-b border-zinc-300/80 bg-white/90 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/90 print:hidden">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{copy.pdf.backToSite}</span>
            </button>
            <div className="hidden sm:block">
              <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                {copy.pdf.title}
              </p>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{copy.pdf.subtitle}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleLocale}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{copy.nav.switchToLocaleLabel}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{copy.pdf.downloadMd}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>{copy.pdf.print}</span>
            </button>

            <a
              href={pdfHref}
              download={pdfFilename}
              className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white shadow-xs transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>{copy.pdf.downloadPdf}</span>
            </a>
          </div>
        </div>
      </header>

      {/* A4 Sheet Preview */}
      <div className="px-3 py-6 sm:px-6 sm:py-8 print:p-0">
        <article className="mx-auto w-full max-w-[210mm] bg-white p-[12mm_14mm] text-[13px] leading-normal text-zinc-900 shadow-xl ring-1 ring-zinc-900/5 print:max-w-none print:p-0 print:shadow-none print:ring-0">
          {/* Header */}
          <header className="border-b border-zinc-300 pb-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-zinc-950">
                  {data.profile.name}
                  {data.profile.englishName && data.profile.englishName !== data.profile.name ? (
                    <span className="ml-2.5 text-base font-normal text-zinc-500">
                      {data.profile.englishName}
                    </span>
                  ) : null}
                </h1>
                <p className="mt-0.5 font-mono text-xs font-medium text-zinc-700">
                  {data.profile.title}
                  {data.profile.experienceYears ? ` · ${data.profile.experienceYears}` : ''}
                </p>
              </div>
              {data.profile.location ? (
                <span className="text-xs text-zinc-600">{data.profile.location}</span>
              ) : null}
            </div>

            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-zinc-700">
              {data.profile.contacts.map((contact) => (
                <a key={contact.label} href={contact.href} className="hover:underline">
                  <span className="font-semibold text-zinc-800">{contact.label}:</span>{' '}
                  {contact.value}
                </a>
              ))}
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-zinc-700">{data.profile.summary}</p>
          </header>

          {/* Experience */}
          <section className="mt-5">
            <h2 className="border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-800">
              {copy.sections.experience}
            </h2>
            <div className="mt-3 space-y-4">
              {data.experience.map((item) => (
                <div key={`${item.company}-${item.period}`} className="break-inside-avoid">
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <span className="text-sm font-semibold text-zinc-950">{item.role}</span>
                      <span className="mx-1.5 text-zinc-400">·</span>
                      <span className="text-xs font-medium text-zinc-800">{item.company}</span>
                      {item.location ? (
                        <span className="text-xs text-zinc-500">（{item.location}）</span>
                      ) : null}
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-zinc-600">
                      {item.period}
                    </span>
                  </div>

                  <div className="mt-1.5 space-y-1.5">
                    {item.groups.map((group, idx) => (
                      <div key={group.title ?? `pdf-group-${idx}`}>
                        {group.title ? (
                          <div className="text-[11px] font-semibold text-zinc-800">
                            {group.title}
                          </div>
                        ) : null}
                        <ul className="list-disc space-y-0.5 pl-4 text-[11.5px] text-zinc-700">
                          {group.bullets.map((b) => (
                            <li key={b.text}>
                              {b.label ? (
                                <strong className="font-medium text-zinc-900">{b.label}：</strong>
                              ) : null}
                              {b.text}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {item.techs.length > 0 ? (
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {item.techs.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] text-zinc-600"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </section>

          {/* Skills & Languages */}
          <section className="mt-5">
            <h2 className="border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-800">
              {copy.sections.skills}
            </h2>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {data.skills.map((group) => (
                <div key={group.category} className="break-inside-avoid">
                  <div className="text-[11px] font-semibold text-zinc-800">{group.category}</div>
                  <div className="mt-0.5 text-[11px] text-zinc-700">{group.items.join(' · ')}</div>
                </div>
              ))}
            </div>
            {data.languages.length > 0 ? (
              <div className="mt-2 text-[11px] text-zinc-700">
                <strong className="font-semibold text-zinc-800">
                  {copy.sections.languagesLabel}：
                </strong>
                {data.languages.map((lang) => (
                  <span key={lang.text}>
                    {lang.label ? `${lang.label}（${lang.text}）` : lang.text}
                  </span>
                ))}
              </div>
            ) : null}
          </section>

          {/* Projects */}
          {data.projects.length > 0 ? (
            <section className="mt-5">
              <h2 className="border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-800">
                {copy.sections.projects}
              </h2>
              <div className="mt-3 space-y-3">
                {data.projects.map((project) => (
                  <div key={project.name} className="break-inside-avoid">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <span className="text-sm font-semibold text-zinc-950">{project.name}</span>
                        {project.tagline ? (
                          <>
                            <span className="mx-1.5 text-zinc-400">·</span>
                            <span className="text-xs font-medium text-zinc-700">
                              {project.tagline}
                            </span>
                          </>
                        ) : null}
                      </div>
                      <div className="flex items-center gap-2 font-mono text-[10.5px] text-zinc-600">
                        {project.repoUrl ? (
                          <a href={project.repoUrl} className="hover:underline">
                            GitHub
                          </a>
                        ) : null}
                        {project.liveUrl ? (
                          <a href={project.liveUrl} className="hover:underline">
                            Live Demo
                          </a>
                        ) : null}
                      </div>
                    </div>

                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11.5px] text-zinc-700">
                      {project.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>

                    {project.techs.length > 0 ? (
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {project.techs.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] text-zinc-600"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {/* Education */}
          <section className="mt-5">
            <h2 className="border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-800">
              {copy.sections.education}
            </h2>
            <div className="mt-2 space-y-1.5">
              {data.education.map((edu) => (
                <div
                  key={`${edu.school}-${edu.period}`}
                  className="break-inside-avoid flex items-baseline justify-between gap-2"
                >
                  <div className="text-xs">
                    <span className="font-semibold text-zinc-950">{edu.school}</span>
                    <span className="mx-1.5 text-zinc-400">·</span>
                    <span className="text-zinc-700">{edu.degree}</span>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-zinc-600">{edu.period}</span>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}

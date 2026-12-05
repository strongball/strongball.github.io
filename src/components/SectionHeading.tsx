interface SectionHeadingProps {
  id: string;
  label: string;
  title: string;
}

export function SectionHeading({ id, label, title }: SectionHeadingProps) {
  return (
    <div
      id={id}
      className="mb-6 scroll-mt-20 flex items-baseline gap-3 border-b border-zinc-200 pb-2.5 dark:border-zinc-800 print:mb-3 print:border-zinc-300 print:pb-1.5"
    >
      <span className="font-mono text-xs font-medium uppercase tracking-widest text-zinc-400 dark:text-zinc-500 print:text-zinc-500">
        {label}
      </span>
      <h2 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 print:text-base print:text-zinc-900">
        {title}
      </h2>
    </div>
  );
}

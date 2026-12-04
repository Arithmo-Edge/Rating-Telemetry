import React from 'react';

interface SectionHeadingProps {
  id: string;
  title: string;
  lead?: string;
}

export function SectionHeading({ id, title, lead }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-[#0F172A] [text-wrap:balance]">
        <span>{title}</span>
        <a
          href={`#${id}`}
          aria-label={`Anchor to ${title}`}
          className="ml-2 inline-flex items-center justify-center rounded-md border border-sky-200 bg-sky-50 px-1.5 py-0.5 font-mono text-xs font-semibold text-sky-700 align-middle transition-colors hover:border-sky-400 hover:bg-sky-100"
        >
          #
        </a>
      </h2>
      {lead && (
        <p className="max-w-[74ch] text-sm sm:text-base leading-relaxed text-[#475569]">{lead}</p>
      )}
    </div>
  );
}

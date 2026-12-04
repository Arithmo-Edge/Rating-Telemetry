import React from 'react';

interface SectionHeadingProps {
  id: string;
  title: string;
  lead?: string;
}

export function SectionHeading({ id, title, lead }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
        <span>{title}</span>
        <a
          href={`#${id}`}
          aria-label={`Anchor to ${title}`}
          className="ml-2 inline-flex items-center justify-center rounded-md border border-cyan-500/30 px-1.5 py-0.5 font-mono text-xs font-semibold text-cyan-400 align-middle transition-colors hover:border-cyan-400 hover:bg-cyan-500/15"
        >
          #
        </a>
      </h2>
      {lead && <p className="max-w-[74ch] text-sm sm:text-base leading-relaxed text-slate-300">{lead}</p>}
    </div>
  );
}

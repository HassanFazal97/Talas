"use client";

interface ReelEmbedProps {
  url: string;
  html?: string;
}

export default function ReelEmbed({ url, html }: ReelEmbedProps) {
  if (html) {
    return (
      <div
        className="w-72 flex-shrink-0 bg-[#141414] border border-[#2a2a2a] overflow-hidden"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  // Fallback: link card
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="w-64 h-80 flex-shrink-0 bg-[#141414] border border-[#2a2a2a] flex flex-col items-center justify-center gap-3 text-[#6b6b6b] hover:text-white hover:border-[#6b6b6b] transition-all group"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
      <span className="text-[10px] tracking-widest uppercase">View Reel</span>
    </a>
  );
}

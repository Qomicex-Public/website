export default function StatBadge({ text, href }: { text: string; href: string }) {
  return (
    <a href={href} className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[.06] py-1.5 pl-3.5 pr-2.5 text-[13px] font-medium text-slate-100 transition-colors hover:border-primary/60">
      <span className="size-1.5 rounded-full bg-primary" />
      {text}
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
    </a>
  );
}

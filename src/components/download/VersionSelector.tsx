export interface VersionOption {
  id: string;
  title: string;
  version: string;
  date: string;
}

export interface VersionSelectorProps {
  label: string;
  unavailable: string;
  options: VersionOption[];
}

export default function VersionSelector({ label, unavailable, options }: VersionSelectorProps) {
  return (
    <div role="listbox" aria-label={label} id="ver-list" className="grid gap-2">
      {options.map(({ id, title, version, date }, index) => (
        <button
          key={id} type="button" role="option" data-ver={id} aria-selected={index === 0}
          className="group flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors enabled:hover:bg-white/5 aria-selected:border-primary/60 aria-selected:bg-primary/[.07] disabled:cursor-not-allowed disabled:text-muted-foreground"
        >
          <span aria-hidden="true" className="grid size-4 shrink-0 place-items-center rounded-full border border-slate-500 group-aria-selected:border-primary">
            <span className="size-2 rounded-full group-aria-selected:bg-primary" />
          </span>
          <span className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="font-semibold">{title}</span>
            <span className="text-xs text-muted-foreground">{version}</span>
          </span>
          <time dateTime={date} className="shrink-0 text-xs tabular-nums text-muted-foreground group-disabled:hidden">{date}</time>
          <span className="hidden max-w-[40%] text-right text-xs group-disabled:block">{unavailable}</span>
        </button>
      ))}
    </div>
  );
}

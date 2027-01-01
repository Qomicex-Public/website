export interface AppInfoCardProps {
  logoSrc: string;
  since: string;
  description: string;
}

export default function AppInfoCard({ logoSrc, since, description }: AppInfoCardProps) {
  return (
    <header>
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
        <img src={logoSrc} alt="" width={80} height={80} className="size-16 object-contain sm:size-20" />
        <div>
          <h1>Qomicex Launcher</h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <time dateTime="2026-01-01">{since}</time>
            <a href="https://www.gnu.org/licenses/gpl-3.0.en.html" target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-primary">GPL-3.0</a>
          </div>
        </div>
      </div>
      <p className="mt-6 max-w-[68ch] text-slate-200 sm:text-lg">{description}</p>
    </header>
  );
}

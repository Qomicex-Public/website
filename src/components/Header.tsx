import { Button } from '@qomicex/plugin-ui';

export interface NavLink {
  href: string;
  label: string;
  external?: boolean;
}

export interface HeaderProps {
  homeHref: string;
  brand: string;
  links: NavLink[];
  currentPath: string;
  switchHref: string;
  switchLabel: string;
  switchLang: string;
  logoSrc: string;
  logoSrcSet: string;
  logoWidth: number;
  logoHeight: number;
  children: React.ReactNode;
}

export default function Header({ homeHref, brand, links, currentPath, switchHref, switchLabel, switchLang, logoSrc, logoSrcSet, logoWidth, logoHeight, children }: HeaderProps) {
  const norm = (p: string) => p.replace(/\/$/, '');
  const en = switchLang === 'zh';
  return (
    <header className="site-header sticky top-0 z-50">
      <div className="site-width flex h-full items-center justify-between">
        <a href={homeHref} className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
          <img src={logoSrc} srcSet={logoSrcSet} width={logoWidth} height={logoHeight} alt="" className="h-8 w-auto" />
          <span className="max-[420px]:hidden">{brand}</span>
          <span className="min-[421px]:hidden">Qomicex</span>
        </a>
        <nav id="nav-menu" aria-label={en ? 'Main' : '主导航'} className="hidden max-lg:absolute max-lg:inset-x-0 max-lg:top-full max-lg:max-h-[80dvh] max-lg:overflow-auto max-lg:border-b max-lg:bg-background max-lg:p-4 lg:block">
          <ul className="flex flex-col gap-1 lg:flex-row lg:gap-2">
            {links.map(({href, label, external}) => (
              <li key={href}>
                <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener' : undefined}
                  aria-current={norm(href) === norm(currentPath) ? 'page' : undefined}
                  className="flex items-center gap-1 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white aria-[current=page]:bg-primary/10 aria-[current=page]:text-primary">
                  {label}
                  {external && <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M2 10 10 2M3 2h7v7" /></svg>}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2 text-slate-300">
          {children}
          <span className="h-4 w-px bg-white/15" />
          <a href={switchHref} hrefLang={switchLang} aria-label={en ? '切换到简体中文' : 'Switch to English'} data-lang-switch={switchLang} className="flex h-10 items-center gap-2 px-2 text-sm font-medium hover:text-white">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 5h12M8 2v3m3 0C10 11 6 15 2 17m3-9 6 7m1 7 5-12 5 12m-8-4h6"/></svg>
            {switchLabel}
          </a>
          <Button id="menu-btn" variant="ghost" size="icon" className="lg:hidden" aria-controls="nav-menu" aria-expanded="false" aria-label={en ? 'Menu' : '菜单'}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
          </Button>
        </div>
      </div>
    </header>
  );
}

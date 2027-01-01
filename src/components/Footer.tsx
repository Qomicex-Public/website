import { Separator } from '@qomicex/plugin-ui';

export interface FooterLink {
  href: string;
  label: string;
  external?: boolean;
}

export interface FooterProps {
  copyright: string;
  links: FooterLink[];
  downloadsText: string;
  usageText: string;
  dataUpdatedText: string;
  dataUpdatedDate: string;
}

export default function Footer({ copyright, links, downloadsText, usageText, dataUpdatedText, dataUpdatedDate }: FooterProps) {
  return (
    <footer className="text-muted-foreground">
      <Separator />
      <div className="site-width py-10 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <span className="font-semibold text-foreground">{copyright}</span>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {links.map(({href, label, external}) => (
              <a key={href} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener' : undefined} className="transition-colors hover:text-primary">{label}</a>
            ))}
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs tabular-nums">
          <span>{downloadsText}</span><span>{usageText}</span>
          <span>{dataUpdatedText} <time>{dataUpdatedDate}</time></span>
        </div>
      </div>
    </footer>
  );
}

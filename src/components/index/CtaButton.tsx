import '../../lib/ssr-dom-shim';
import { Button } from '@qomicex/plugin-ui';

export interface CtaButtonProps {
  id: string;
  label: string;
  kind: 'hero' | 'pre';
}

export default function CtaButton({ id, label, kind }: CtaButtonProps) {
  const primary = kind === 'hero';
  return (
    <Button id={id} variant={primary ? 'default' : 'outline'} aria-haspopup="dialog"
      className={'h-12 gap-2.5 rounded-xl px-5 text-[15px] font-semibold transition-colors sm:h-[3.25rem] sm:px-7 sm:text-base ' +
        (primary ? 'bg-primary text-primary-foreground hover:bg-emerald-300' : 'border-white/25 bg-white/[.08] text-white hover:bg-white/15 hover:text-white')}>
      <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
        <path d={primary ? 'M12 15V3m9 12v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4m4-5 5 5 5-5' : 'M9 3h6m-5 0v7L3.5 19a1.5 1.5 0 0 0 1.3 2.2h14.4a1.5 1.5 0 0 0 1.3-2.2L14 10V3M7 15h10'} />
      </svg>
      {label}
    </Button>
  );
}

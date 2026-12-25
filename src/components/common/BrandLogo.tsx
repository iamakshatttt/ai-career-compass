import { cn } from '@/lib/utils';

interface BrandLogoProps {
  dark?: boolean;
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ compact = false, className }: BrandLogoProps) {
  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#f5c518]/45 bg-gradient-to-br from-[#171c28] to-[#080a0f] shadow-[0_0_16px_-3px_rgba(245,197,24,0.45)]">
        {/* Stealth Bat-Wing Compass Emblem */}
        <svg viewBox="0 0 36 24" className="h-5 w-7 text-[#f5c518]" fill="currentColor" aria-hidden="true">
          <path d="M18 2.5 20.6 7c2.4-.2 4.8-1.3 6.2-3 .5 3.1 2.2 5.4 5.7 6-2.4 1.6-3.7 3.8-4 6.7-2.2-1.8-4.3-2.1-6.1-.8-1.5 1.1-2.5 3.1-4.4 5.6-1.9-2.5-2.9-4.5-4.4-5.6-1.8-1.3-3.9-1-6.1.8-.3-2.9-1.6-5.1-4-6.7 3.5-.6 5.2-2.9 5.7-6 1.4 1.7 3.8 2.8 6.2 3L18 2.5Z" />
        </svg>
      </div>
      {!compact && (
        <div className="leading-tight">
          <div className="font-display text-[15px] font-extrabold tracking-tight text-slate-50">
            AI Career <span className="text-[#f5c518]">Compass</span>
          </div>
          <div className="text-[10px] font-semibold tracking-widest uppercase text-[#94a3b8]">
            Vocational & AI Guidance
          </div>
        </div>
      )}
    </div>
  );
}

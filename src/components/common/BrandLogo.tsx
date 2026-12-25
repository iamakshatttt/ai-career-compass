import { cn } from '@/lib/utils';

interface BrandLogoProps {
  dark?: boolean;
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ compact = false, className }: BrandLogoProps) {
  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-[#1d1d26] to-[#0a0a0e] shadow-[0_0_20px_-6px_rgba(99,102,241,0.55),inset_0_1px_0_rgba(255,255,255,0.18)]">
        {/* Precision Geometric AI Compass Emblem */}
        <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="10.5" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          <path d="M14 4.5 17 11l6.5 3-6.5 3-3 6.5-3-6.5L4.5 14l6.5-3 3-6.5Z" fill="url(#compassGrad)" />
          <circle cx="14" cy="14" r="1.9" fill="#050507" />
          <defs>
            <linearGradient id="compassGrad" x1="4.5" y1="4.5" x2="23.5" y2="23.5" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f5f5f7" />
              <stop offset="55%" stopColor="#c7d2fe" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      {!compact && (
        <div className="leading-tight">
          <div className="font-display text-[15px] font-bold tracking-tight text-[#f5f5f7]">
            AI Career <span className="text-[#a5b4fc]">Compass</span>
          </div>
          <div className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#71717a]">
            Vocational & AI Guidance
          </div>
        </div>
      )}
    </div>
  );
}

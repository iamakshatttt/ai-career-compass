import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium tracking-tight transition-colors whitespace-nowrap',
  {
    variants: {
      variant: {
        default: 'bg-[#f5f5f7] text-[#050507]',
        navy: 'bg-white/[0.06] text-[#d4d4d8] border border-white/[0.1]',
        purple: 'bg-[#6366f1]/15 text-[#c7d2fe] border border-[#818cf8]/30',
        blue: 'bg-sky-500/15 text-sky-300 border border-sky-400/25',
        teal: 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/25',
        amber: 'bg-amber-500/15 text-amber-200 border border-amber-400/30',
        red: 'bg-rose-500/15 text-rose-300 border border-rose-400/30',
        outline: 'border border-white/[0.14] text-[#d4d4d8] bg-transparent',
      },
    },
    defaultVariants: {
      variant: 'navy',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

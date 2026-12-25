import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors whitespace-nowrap',
  {
    variants: {
      variant: {
        default: 'bg-[#f5c518] text-[#06070a]',
        navy: 'bg-[#1a2130] text-slate-200 border border-[#2d374c]',
        purple: 'bg-[#f5c518]/15 text-[#fde047] border border-[#f5c518]/35',
        blue: 'bg-sky-500/15 text-sky-300 border border-sky-400/30',
        teal: 'bg-teal-500/15 text-teal-300 border border-teal-400/30',
        amber: 'bg-amber-500/15 text-amber-300 border border-amber-400/35',
        red: 'bg-red-500/15 text-red-300 border border-red-400/35',
        outline: 'border border-[#334057] text-slate-300 bg-[#0d111a]',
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

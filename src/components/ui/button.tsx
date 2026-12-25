import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c518]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06070a] disabled:pointer-events-none disabled:opacity-45 active:scale-[0.98]',
  {
    variants: {
      variant: {
        default:
          'bg-[#1c2333] text-slate-100 border border-[#2f3b52] hover:bg-[#252f44] hover:border-[#f5c518]/40 shadow-soft',
        brand:
          'bg-gradient-to-r from-[#f5c518] via-[#facc15] to-[#eab308] text-[#06070a] font-bold hover:brightness-105 shadow-[0_0_24px_-6px_rgba(245,197,24,0.55)]',
        secondary:
          'bg-[#141925] text-[#fde68a] hover:bg-[#1c2333] border border-[#f5c518]/25',
        outline:
          'border border-[#2b3548] bg-[#0c1018] text-slate-100 hover:bg-[#151b28] hover:border-[#f5c518]/50',
        ghost: 'text-slate-300 hover:bg-[#171d2a] hover:text-[#f5c518]',
        destructive: 'bg-red-600/90 text-white hover:bg-red-500 border border-red-400/30',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-8.5 px-3 py-1.5 text-xs rounded-lg',
        lg: 'h-12 px-6 text-base rounded-xl',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
);
Button.displayName = 'Button';

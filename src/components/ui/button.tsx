import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818cf8]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050507] disabled:pointer-events-none disabled:opacity-45 active:scale-[0.985]',
  {
    variants: {
      variant: {
        default:
          'bg-[#181820] text-[#f5f5f7] border border-white/10 hover:bg-[#22222d] hover:border-white/20 shadow-soft',
        brand:
          'bg-[#f5f5f7] text-[#050507] font-semibold hover:bg-white shadow-[0_0_26px_-6px_rgba(129,140,248,0.55)]',
        secondary:
          'bg-[#6366f1]/15 text-[#c7d2fe] hover:bg-[#6366f1]/25 border border-[#818cf8]/30',
        outline:
          'border border-white/[0.12] bg-white/[0.03] text-[#f4f4f5] hover:bg-white/[0.07] hover:border-white/[0.24] backdrop-blur-md',
        ghost: 'text-[#a1a1aa] hover:bg-white/[0.06] hover:text-white',
        destructive: 'bg-rose-600/90 text-white hover:bg-rose-500 border border-rose-400/30',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-8.5 px-3 py-1.5 text-xs rounded-lg',
        lg: 'h-12 px-6 text-[15px] rounded-xl',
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

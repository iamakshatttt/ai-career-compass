import * as React from 'react';
import { cn } from '@/lib/utils';

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type = 'text', ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        'flex h-10 w-full rounded-xl border border-white/[0.1] bg-[#08080b] px-3.5 py-2 text-sm text-[#f5f5f7] placeholder:text-[#71717a] transition-colors focus-visible:outline-none focus-visible:border-[#818cf8] focus-visible:ring-2 focus-visible:ring-[#6366f1]/25 disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  )
);
Input.displayName = 'Input';

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      'flex min-h-[96px] w-full rounded-xl border border-white/[0.1] bg-[#08080b] px-3.5 py-2.5 text-sm text-[#f5f5f7] placeholder:text-[#71717a] transition-colors focus-visible:outline-none focus-visible:border-[#818cf8] focus-visible:ring-2 focus-visible:ring-[#6366f1]/25 disabled:cursor-not-allowed disabled:opacity-50',
      className
    )}
    {...props}
  />
));
Textarea.displayName = 'Textarea';

export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, ...props }, ref) => (
    <select
      ref={ref}
      className={cn(
        'flex h-10 w-full rounded-xl border border-white/[0.1] bg-[#08080b] px-3 py-2 text-sm text-[#f5f5f7] transition-colors focus-visible:outline-none focus-visible:border-[#818cf8] focus-visible:ring-2 focus-visible:ring-[#6366f1]/25 disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  )
);
Select.displayName = 'Select';

export function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn('text-sm font-medium text-[#e4e4e7] leading-none peer-disabled:opacity-70', className)}
      {...props}
    />
  );
}

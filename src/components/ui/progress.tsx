import * as React from 'react';
import { cn } from '@/lib/utils';

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  indicatorClassName?: string;
}

export function Progress({ value, className, indicatorClassName, ...props }: ProgressProps) {
  const safeValue = Math.max(0, Math.min(100, Number.isFinite(value) ? value : 0));
  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(safeValue)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn('relative h-2.5 w-full overflow-hidden rounded-full bg-[#1e2636]', className)}
      {...props}
    >
      <div
        className={cn(
          'h-full rounded-full bg-gradient-to-r from-[#f5c518] via-[#facc15] to-[#eab308] shadow-[0_0_12px_rgba(245,197,24,0.45)] transition-all duration-500 ease-out',
          indicatorClassName
        )}
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
}

interface SwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
}

export function Switch({ checked, onCheckedChange, disabled, label }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        'relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c518]/50 disabled:cursor-not-allowed disabled:opacity-50',
        checked ? 'bg-[#f5c518] border-[#facc15]' : 'bg-[#1e2636] border-[#334057]'
      )}
    >
      <span
        className={cn(
          'inline-block h-4 w-4 transform rounded-full shadow transition-transform',
          checked ? 'translate-x-6 bg-[#06070a]' : 'translate-x-1 bg-slate-300'
        )}
      />
    </button>
  );
}

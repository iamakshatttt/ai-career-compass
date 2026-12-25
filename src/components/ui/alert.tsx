import * as React from 'react';
import { AlertCircle, CheckCircle2, Info, TriangleAlert } from 'lucide-react';
import { cn } from '@/lib/utils';

type AlertVariant = 'info' | 'warning' | 'error' | 'success';

const variantStyles: Record<AlertVariant, { box: string; icon: React.ReactNode }> = {
  info: {
    box: 'border-sky-400/25 bg-sky-500/[0.08] text-sky-100',
    icon: <Info className="h-4 w-4 shrink-0 text-sky-400 mt-0.5" />,
  },
  warning: {
    box: 'border-amber-400/25 bg-amber-500/[0.08] text-amber-100',
    icon: <TriangleAlert className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />,
  },
  error: {
    box: 'border-rose-400/25 bg-rose-500/[0.08] text-rose-100',
    icon: <AlertCircle className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />,
  },
  success: {
    box: 'border-emerald-400/25 bg-emerald-500/[0.08] text-emerald-100',
    icon: <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />,
  },
};

interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  title?: string;
}

export function Alert({ variant = 'info', title, className, children, ...props }: AlertProps) {
  const style = variantStyles[variant];
  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={cn('flex items-start gap-3 rounded-xl border p-4 text-sm leading-relaxed backdrop-blur-sm', style.box, className)}
      {...props}
    >
      {style.icon}
      <div className="min-w-0 flex-1 space-y-1">
        {title && <p className="font-semibold text-white">{title}</p>}
        <div className="opacity-95">{children}</div>
      </div>
    </div>
  );
}

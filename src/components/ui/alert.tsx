import * as React from 'react';
import { AlertCircle, CheckCircle2, Info, TriangleAlert } from 'lucide-react';
import { cn } from '@/lib/utils';

type AlertVariant = 'info' | 'warning' | 'error' | 'success';

const variantStyles: Record<AlertVariant, { box: string; icon: React.ReactNode }> = {
  info: {
    box: 'border-sky-400/30 bg-sky-500/10 text-sky-100',
    icon: <Info className="h-4 w-4 shrink-0 text-sky-400 mt-0.5" />,
  },
  warning: {
    box: 'border-[#f5c518]/35 bg-[#f5c518]/10 text-[#fef3c7]',
    icon: <TriangleAlert className="h-4 w-4 shrink-0 text-[#f5c518] mt-0.5" />,
  },
  error: {
    box: 'border-red-400/35 bg-red-500/10 text-red-100',
    icon: <AlertCircle className="h-4 w-4 shrink-0 text-red-400 mt-0.5" />,
  },
  success: {
    box: 'border-teal-400/35 bg-teal-500/10 text-teal-100',
    icon: <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-400 mt-0.5" />,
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
      className={cn('flex items-start gap-3 rounded-xl border p-4 text-sm leading-relaxed', style.box, className)}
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

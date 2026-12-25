import React from 'react';
import { cn } from '@/lib/utils';

interface PageHeaderProps {
  title: string;
  description: string;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

export function PageHeader({ title, description, badge, actions, className }: PageHeaderProps) {
  return (
    <div
      className={cn(
        'mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between',
        className
      )}
    >
      <div className="space-y-1.5 min-w-0">
        {badge && <div className="mb-1">{badge}</div>}
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
          {title}
        </h1>
        <p className="max-w-2xl text-sm text-slate-600 leading-relaxed">{description}</p>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>}
    </div>
  );
}

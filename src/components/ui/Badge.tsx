import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  color?: 'amber' | 'violet' | 'emerald' | 'cyan' | 'rose';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  className = '',
  color = 'violet',
}) => {
  const colorMap = {
    amber: 'bg-amber-200 text-slate-900',
    violet: 'bg-violet-200 text-slate-900 dark:bg-violet-900 dark:text-violet-100',
    emerald: 'bg-emerald-200 text-slate-900 dark:bg-emerald-900 dark:text-emerald-100',
    cyan: 'bg-cyan-200 text-slate-900 dark:bg-cyan-900 dark:text-cyan-100',
    rose: 'bg-rose-200 text-slate-900 dark:bg-rose-900 dark:text-rose-100',
  };

  return (
    <span className={`brutal-badge inline-flex items-center gap-1.5 text-xs font-mono ${colorMap[color]} ${className}`}>
      {children}
    </span>
  );
};

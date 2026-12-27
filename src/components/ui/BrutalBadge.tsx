import type { ReactNode } from 'react';

interface BrutalBadgeProps {
  children: ReactNode;
  className?: string;
}

export function BrutalBadge({ children, className = '' }: BrutalBadgeProps) {
  return (
    <span
      className={`inline-block rounded border-2 border-[#111111] bg-white px-2.5 py-0.5 text-xs font-bold ${className}`}
    >
      {children}
    </span>
  );
}

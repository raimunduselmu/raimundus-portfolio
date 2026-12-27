import type { ReactNode } from 'react';

interface BrutalContainerProps {
  children: ReactNode;
  className?: string;
}

export function BrutalContainer({ children, className = '' }: BrutalContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

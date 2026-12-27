import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface BrutalButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'yellow' | 'mint';
  children: ReactNode;
}

const variantClasses: Record<NonNullable<BrutalButtonProps['variant']>, string> = {
  primary: 'bg-[#ff5c35] text-white',
  secondary: 'bg-white text-[#111111]',
  yellow: 'bg-[#ffd23f] text-[#111111]',
  mint: 'bg-[#5ce1a6] text-[#111111]',
};

export function BrutalButton({
  variant = 'secondary',
  className = '',
  children,
  ...props
}: BrutalButtonProps) {
  return (
    <button
      className={`brutal-border brutal-shadow-sm brutal-press-sm cursor-pointer rounded-md px-4 py-2 font-bold ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

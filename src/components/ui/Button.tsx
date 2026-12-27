import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'secondary',
  children,
  className = '',
  ...props
}) => {
  const baseClasses = 'brutal-btn font-mono text-sm transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none';
  
  const variantClasses = {
    primary: 'bg-amber-300 text-slate-900 hover:bg-amber-400',
    secondary: 'bg-violet-200 text-slate-900 hover:bg-violet-300 dark:bg-violet-900 dark:text-violet-100',
    outline: 'bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100',
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

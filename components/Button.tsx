import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', className = '', children, ...props }) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 text-sm font-bold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-gradient-to-r from-brand-2 to-brand-dark hover:from-brand-2 hover:to-brand-2 text-white shadow-lg shadow-brand-2/20 dark:shadow-brand-2/10 hover:-translate-y-0.5",
    secondary: "bg-white text-brand-dark border border-gray-200 hover:bg-gray-50 hover:border-gray-300 dark:bg-white/5 dark:text-white dark:border-white/10 dark:hover:bg-white/10",
    ghost: "bg-transparent text-gray-600 hover:text-brand-2 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/5",
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};
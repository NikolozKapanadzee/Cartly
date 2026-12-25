import type { ButtonHTMLAttributes } from 'react';

const variants = {
  primary:
    'rounded-lg bg-stone-900 px-3 py-2 text-sm font-medium text-white hover:bg-stone-800 disabled:bg-stone-300',
  secondary:
    'px-3 py-1 text-stone-700 hover:bg-stone-50 disabled:text-stone-300',
  danger: 'text-sm text-red-600 hover:text-red-700 disabled:text-stone-400',
} as const;

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
};

export function Button({
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`cursor-pointer disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...props}
    />
  );
}

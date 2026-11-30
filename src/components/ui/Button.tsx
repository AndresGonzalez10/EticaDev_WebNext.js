import * as React from 'react';
import { cn } from '@/lib/utils/cn';
import type { ButtonVariant, ButtonSize } from '@/types/design';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-white hover:bg-primary-dark active:bg-primary-dark shadow-sm focus-visible:ring-primary',
  secondary:
    'bg-surface text-text-primary border border-border hover:bg-background active:bg-neutral-disabled focus-visible:ring-primary',
  outline:
    'bg-transparent text-primary border border-primary hover:bg-primary-soft active:bg-primary-soft/80 focus-visible:ring-primary',
  danger:
    'bg-danger-account text-white hover:bg-red-700 active:bg-red-800 shadow-sm focus-visible:ring-danger-account',
  ghost:
    'bg-transparent text-text-secondary hover:text-text-primary hover:bg-neutral-disabled/40 active:bg-neutral-disabled/60 focus-visible:ring-primary',
  disabled:
    'bg-neutral-disabled text-text-secondary/60 cursor-not-allowed border-transparent shadow-none',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 px-3 text-xs rounded-lg gap-1.5',
  md: 'h-11 px-5 text-sm rounded-xl gap-2 font-medium',
  lg: 'h-13 px-7 text-base rounded-2xl gap-2.5 font-semibold',
};

/**
 * Componente Botón oficial del sistema de diseño ÉticaDev.
 * Cumple con accesibilidad WAI-ARIA, soporte para spinner de carga, iconos y variantes Figma.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      disabled = false,
      leftIcon,
      rightIcon,
      children,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || isLoading || variant === 'disabled';
    const activeVariant = isDisabled && variant !== 'danger' ? 'disabled' : variant;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        className={cn(
          'inline-flex items-center justify-center transition-all duration-150 select-none outline-none font-medium',
          'focus-visible:ring-2 focus-visible:ring-offset-2',
          !isDisabled && 'active:scale-[0.98]',
          variantStyles[activeVariant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {isLoading ? (
          <>
            <svg
              className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Cargando...</span>
          </>
        ) : (
          <>
            {leftIcon && <span className="inline-flex shrink-0" aria-hidden="true">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="inline-flex shrink-0" aria-hidden="true">{rightIcon}</span>}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

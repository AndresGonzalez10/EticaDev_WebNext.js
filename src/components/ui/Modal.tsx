'use client';

import * as React from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils/cn';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showCloseButton?: boolean;
  closeOnClickOutside?: boolean;
  className?: string;
}

const sizeStyles = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
};

/**
 * Componente Modal accesible del sistema de diseño ÉticaDev.
 * Utilizado para resultados de evaluaciones (Aprobado/Reprobado), detalles de insignias,
 * edición de perfil y confirmaciones críticas.
 */
export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  size = 'md',
  showCloseButton = true,
  closeOnClickOutside = true,
  className,
}) => {
  const [isMounted, setIsMounted] = React.useState(false);
  const titleId = React.useId();
  const descId = React.useId();

  // Asegurar que solo se monte en el cliente (evitar desajustes de hidratación SSR)
  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  // Bloquear el scroll del body mientras el modal esté abierto
  React.useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Cerrar con la tecla Escape
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isMounted || !isOpen) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={description ? descId : undefined}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop con desenfoque suave */}
      <div
        className="fixed inset-0 bg-text-primary/40 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
        onClick={() => closeOnClickOutside && onClose()}
        aria-hidden="true"
      />

      {/* Contenedor del Modal */}
      <div
        className={cn(
          'relative w-full z-10 bg-surface rounded-3xl shadow-modal border border-border',
          'p-6 sm:p-8 max-h-[90vh] overflow-y-auto transition-all',
          'animate-in zoom-in-95 duration-200',
          sizeStyles[size],
          className
        )}
      >
        {/* Botón de Cierre (X) */}
        {showCloseButton && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar modal"
            className="absolute top-5 right-5 p-1.5 rounded-full text-text-secondary hover:text-text-primary hover:bg-neutral-disabled/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}

        {/* Encabezado Opcional */}
        {(title || description) && (
          <div className="mb-5 text-center sm:text-left pr-6">
            {title && (
              <h2 id={titleId} className="text-xl font-bold text-text-primary">
                {title}
              </h2>
            )}
            {description && (
              <p id={descId} className="text-sm text-text-secondary mt-1">
                {description}
              </p>
            )}
          </div>
        )}

        {/* Contenido del Modal */}
        <div className="w-full">{children}</div>
      </div>
    </div>,
    document.body
  );
};

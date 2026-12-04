'use client';

import * as React from 'react';
import { Modal } from '@/components/ui/Modal';

export interface DeleteAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmDelete: (password: string) => void | Promise<void>;
}

export function DeleteAccountModal({ isOpen, onClose, onConfirmDelete }: DeleteAccountModalProps) {
  const [password, setPassword] = React.useState('');
  const [understood, setUnderstood] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    setPassword('');
    setUnderstood(false);
    setIsSubmitting(false);
    setError('');
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) {
      setError('Debes ingresar tu contraseña actual para confirmar.');
      return;
    }
    if (!understood) {
      setError('Debes confirmar que entiendes que perderás tu progreso.');
      return;
    }

    setIsSubmitting(true);
    setError('');
    try {
      await onConfirmDelete(password);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo procesar la eliminación.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const canConfirm = password.length > 0 && understood && !isSubmitting;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      showCloseButton={true}
      size="md"
      className="p-6 sm:p-8"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#A84E4E]">
            Zona de peligro
          </span>
          <h2 className="text-2xl font-extrabold text-[#17191B] mt-1">
            Eliminar cuenta
          </h2>
          <p className="text-sm text-[#6B7280] mt-1">
            Lee atentamente antes de confirmar esta acción.
          </p>
        </div>

        {/* Alerta de peligro */}
        <div className="bg-[#FDF2F2] border border-[#FDE8E8] rounded-2xl p-4 flex items-start gap-3">
          <svg className="w-5 h-5 text-[#A84E4E] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
            Esta solicitud afectará tu cuenta, tus puntos y el progreso guardado de forma permanente. La eliminación de datos seguirá el Aviso de Privacidad.
          </p>
        </div>

        {/* Input Contraseña actual */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="delete-modal-pass" className="text-xs sm:text-sm font-semibold text-[#111527]">
            Contraseña actual
          </label>
          <input
            id="delete-modal-pass"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError('');
            }}
            placeholder="••••••••••"
            className="w-full rounded-2xl border border-[#E5E7EB] bg-[#F9FAF9] px-4 py-3.5 text-sm text-[#17191B] focus:bg-white focus:border-[#A84E4E] focus:outline-none focus:ring-2 focus:ring-[#A84E4E]/20 transition-all"
          />
        </div>

        {/* Checkbox de confirmación */}
        <label className="flex items-center gap-2.5 cursor-pointer select-none text-xs sm:text-sm text-[#17191B] font-medium mt-1">
          <input
            type="checkbox"
            checked={understood}
            onChange={(e) => {
              setUnderstood(e.target.checked);
              if (error) setError('');
            }}
            className="w-4 h-4 rounded text-[#A84E4E] focus:ring-[#A84E4E] border-[#D1D5DB]"
          />
          <span>Entiendo que perderé mi progreso.</span>
        </label>

        {error && (
          <p className="text-xs text-[#A84E4E] font-medium">
            {error}
          </p>
        )}

        {/* Botones de Acción */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#F5F6F7]">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full text-xs font-semibold text-[#6B7280] hover:text-[#17191B] transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={!canConfirm}
            className={`text-xs sm:text-sm font-semibold py-3 px-6 rounded-full inline-flex items-center gap-2 transition-all shadow-sm ${
              canConfirm
                ? 'bg-[#A84E4E] text-white hover:bg-[#933D3D] cursor-pointer'
                : 'bg-[#E9EAEC] text-[#9CA3AF] cursor-not-allowed'
            }`}
          >
            Eliminar mi cuenta
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </form>
    </Modal>
  );
}

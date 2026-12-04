'use client';

import * as React from 'react';
import { Modal } from '@/components/ui/Modal';

export interface EditNameModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentName: string;
  onSave: (newName: string) => void | Promise<void>;
}

export function EditNameModal({ isOpen, onClose, currentName, onSave }: EditNameModalProps) {
  const [name, setName] = React.useState(currentName);
  const [error, setError] = React.useState('');
  const [isSaving, setIsSaving] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);

  React.useEffect(() => {
    setName(currentName);
    setError('');
    setIsSaving(false);
    setIsSuccess(false);
  }, [currentName, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('El nombre no puede estar vacío.');
      return;
    }
    if (trimmed.length < 2) {
      setError('El nombre debe tener al menos 2 caracteres.');
      return;
    }
    if (trimmed.length > 120) {
      setError('El nombre no puede exceder 120 caracteres.');
      return;
    }

    setIsSaving(true);
    setError('');
    try {
      await onSave(trimmed);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 600);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo actualizar el nombre.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      showCloseButton={true}
      size="md"
      className="p-6 sm:p-8"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
            Configuración de cuenta
          </span>
          <h2 className="text-2xl font-extrabold text-[#17191B] mt-1">
            Información de cuenta
          </h2>
          <p className="text-sm text-[#6B7280] mt-1">
            Los cambios se guardarán en tu perfil.
          </p>
        </div>

        {/* Campo Nombre Completo */}
        <div className="flex flex-col gap-2">
          <label htmlFor="modal-nombre-input" className="text-xs sm:text-sm font-semibold text-[#111527]">
            Nombre completo
          </label>
          <input
            id="modal-nombre-input"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            placeholder="Ingresa tu nombre completo"
            className="w-full rounded-2xl border border-[#E5E7EB] bg-[#F9FAF9] px-4 py-3.5 text-sm text-[#17191B] placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#35C575] focus:outline-none focus:ring-2 focus:ring-[#35C575]/20 transition-all"
            autoFocus
          />
          {error && (
            <p className="text-xs text-[#A84E4E] font-medium mt-1">
              {error}
            </p>
          )}
        </div>

        {/* Mensaje de éxito si se guardó */}
        {isSuccess && (
          <div className="p-3 rounded-xl bg-[#ECF8F1] border border-[#35C575]/30 text-[#258B52] text-xs font-semibold flex items-center gap-2">
            <svg className="w-4 h-4 text-[#35C575]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            ¡Nombre actualizado correctamente!
          </div>
        )}

        {/* Botones de Acción */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full text-xs font-semibold text-[#6B7280] hover:text-[#17191B] transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="bg-[#17191B] text-white text-xs sm:text-sm font-semibold py-3 px-6 rounded-full hover:bg-[#2A2E33] transition-colors inline-flex items-center gap-2 shadow-sm cursor-pointer"
          >
            Guardar cambios
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </form>
    </Modal>
  );
}

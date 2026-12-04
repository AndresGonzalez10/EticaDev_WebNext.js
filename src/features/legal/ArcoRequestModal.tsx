'use client';

import * as React from 'react';
import { Modal } from '@/components/ui/Modal';
import { ApiClientError, profileService } from '@/lib/api';
import type { ArcoRight } from '@/types/api';

export interface ArcoRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultName?: string;
  defaultEmail?: string;
}

export type ArcoType = 'acceso' | 'rectificacion' | 'cancelacion' | 'oposicion';

const ARCO_RIGHT_MAP: Record<ArcoType, ArcoRight> = {
  acceso: 'ACCESS',
  rectificacion: 'RECTIFICATION',
  cancelacion: 'CANCELLATION',
  oposicion: 'OPPOSITION',
};

export function ArcoRequestModal({
  isOpen,
  onClose,
  defaultName = '',
  defaultEmail = '',
}: ArcoRequestModalProps) {
  const [arcoType, setArcoType] = React.useState<ArcoType>('acceso');
  const [fullName, setFullName] = React.useState(defaultName);
  const [email, setEmail] = React.useState(defaultEmail);
  const [description, setDescription] = React.useState('');
  const [isConfirmed, setIsConfirmed] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [error, setError] = React.useState('');
  const [folioNumber, setFolioNumber] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (isOpen) {
      if (defaultName) setFullName(defaultName);
      if (defaultEmail) setEmail(defaultEmail);
      setDescription('');
      setIsConfirmed(false);
      setIsSubmitting(false);
      setError('');
      setFolioNumber(null);
    }
  }, [isOpen, defaultName, defaultEmail]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Debes ingresar tu nombre completo.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Debes ingresar un correo electrónico válido.');
      return;
    }
    if (!description.trim() || description.trim().length < 10) {
      setError('Por favor describe con mayor detalle el motivo de tu solicitud (mínimo 10 caracteres).');
      return;
    }
    if (!isConfirmed) {
      setError('Debes confirmar la titularidad de los datos personales.');
      return;
    }

    setIsSubmitting(true);
    setError('');
    try {
      const receipt = await profileService.createArcoRequest({
        right: ARCO_RIGHT_MAP[arcoType],
        reasonCode: 'USER_REQUEST',
      });
      setFolioNumber(receipt.folio);
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : 'No pudimos registrar tu solicitud ARCO en este momento.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      showCloseButton={true}
      size="lg"
      className="p-6 sm:p-8"
    >
      {folioNumber ? (
        <div className="flex flex-col items-center text-center gap-4 py-4">
          <div className="w-14 h-14 rounded-full bg-[#ECF8F1] text-[#35C575] flex items-center justify-center">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h2 className="text-2xl font-black text-[#17191B]">
            ¡Solicitud ARCO registrada!
          </h2>

          <div className="bg-[#F5F6F7] border border-[#E5E7EB] rounded-2xl p-4 w-full max-w-md">
            <span className="text-xs text-[#6B7280] block">Número de folio de seguimiento:</span>
            <span className="text-xl font-mono font-black text-[#258B52] tracking-wider block mt-1">
              {folioNumber}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[#4B5563] max-w-md leading-relaxed">
            Hemos recibido tu solicitud de derecho de{' '}
            <strong className="text-[#17191B] uppercase">{arcoType}</strong>. Conforme al Aviso de Privacidad y la normativa de protección de datos, recibirás una respuesta formal en un plazo máximo de 20 días hábiles a <strong>{email}</strong>.
          </p>

          <button
            type="button"
            onClick={onClose}
            className="mt-4 bg-[#17191B] text-white text-xs sm:text-sm font-semibold py-3 px-8 rounded-full hover:bg-[#2A2E33] transition-colors"
          >
            Entendido y cerrar
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
              DERECHOS ARCO
            </span>
            <h2 className="text-2xl font-extrabold text-[#17191B] mt-1">
              Solicitud de Derechos ARCO
            </h2>
            <p className="text-xs sm:text-sm text-[#6B7280] mt-1 leading-relaxed">
              Ejerce tus derechos de Acceso, Rectificación, Cancelación u Oposición sobre tus datos personales recabados por ÉticaDev.
            </p>
          </div>

          {/* Selector de Tipo de Derecho ARCO */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-[#111527] uppercase tracking-wider">
              Tipo de derecho a ejercer:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'acceso', label: 'Acceso' },
                { id: 'rectificacion', label: 'Rectificación' },
                { id: 'cancelacion', label: 'Cancelación' },
                { id: 'oposicion', label: 'Oposición' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setArcoType(item.id as ArcoType)}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all text-center ${
                    arcoType === item.id
                      ? 'border-[#35C575] bg-[#ECF8F1] text-[#258B52] shadow-xs'
                      : 'border-[#E5E7EB] bg-[#F9FAF9] text-[#6B7280] hover:bg-[#F0F1F2]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Campos de Titular */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label htmlFor="arco-name" className="text-xs font-semibold text-[#111527]">
                Nombre del titular
              </label>
              <input
                id="arco-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-xl border border-[#E5E7EB] bg-[#F9FAF9] px-3.5 py-2.5 text-xs sm:text-sm text-[#17191B] focus:bg-white focus:border-[#35C575] focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="arco-email" className="text-xs font-semibold text-[#111527]">
                Correo de contacto
              </label>
              <input
                id="arco-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-[#E5E7EB] bg-[#F9FAF9] px-3.5 py-2.5 text-xs sm:text-sm text-[#17191B] focus:bg-white focus:border-[#35C575] focus:outline-none"
              />
            </div>
          </div>

          {/* Motivo o Descripción */}
          <div className="flex flex-col gap-1">
            <label htmlFor="arco-desc" className="text-xs font-semibold text-[#111527]">
              Descripción o motivo de la solicitud
            </label>
            <textarea
              id="arco-desc"
              rows={3}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (error) setError('');
              }}
              placeholder="Explica qué datos deseas consultar, corregir o eliminar..."
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#F9FAF9] p-3 text-xs sm:text-sm text-[#17191B] placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#35C575] focus:outline-none resize-none"
            />
          </div>

          {/* Checkbox de Protesta de Verdad */}
          <label className="flex items-start gap-2.5 cursor-pointer select-none text-xs text-[#4B5563]">
            <input
              type="checkbox"
              checked={isConfirmed}
              onChange={(e) => {
                setIsConfirmed(e.target.checked);
                if (error) setError('');
              }}
              className="w-4 h-4 rounded text-[#35C575] focus:ring-[#35C575] border-[#D1D5DB] mt-0.5"
            />
            <span>
              Declaro bajo protesta de decir verdad que soy el titular de los datos personales indicados o cuento con la debida representación legal.
            </span>
          </label>

          {error && (
            <p className="text-xs text-[#A84E4E] font-medium">
              {error}
            </p>
          )}

          {/* Botones de Acción */}
          <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#F5F6F7]">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full text-xs font-semibold text-[#6B7280] hover:text-[#17191B] transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="bg-[#17191B] text-white text-xs sm:text-sm font-semibold py-3 px-6 rounded-full hover:bg-[#2A2E33] transition-colors inline-flex items-center gap-2 shadow-sm"
            >
              Enviar solicitud ARCO
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}

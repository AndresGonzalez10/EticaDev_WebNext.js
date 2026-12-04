'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArcoRequestModal } from '@/features/legal/ArcoRequestModal';
import { legalService } from '@/lib/api';
import type { LegalDocumentResponse } from '@/types/api';

const SECTIONS = [
  {
    id: 'sec-01',
    num: '01',
    menuTitle: 'Quién trata los datos',
    title: 'Quién trata tus datos',
    content:
      'ÉticaDev es un proyecto académico desarrollado por un equipo de estudiantes. Los datos del responsable y los canales oficiales deberán confirmarse antes del lanzamiento.',
  },
  {
    id: 'sec-02',
    num: '02',
    menuTitle: 'Datos recopilados',
    title: 'Qué información se recopila',
    content:
      'Nombre, edad declarada, correo electrónico y contraseña protegida mediante hash. También se guarda tu progreso educativo, XP, insignias y resultados de actividades.',
  },
  {
    id: 'sec-03',
    num: '03',
    menuTitle: 'Finalidades',
    title: 'Para qué utilizamos tus datos',
    content:
      'Para crear y proteger tu cuenta, verificar tu acceso, administrar lecciones y mantener los resultados, recompensas y avances obtenidos.',
  },
  {
    id: 'sec-04',
    num: '04',
    menuTitle: 'Almacenamiento',
    title: 'Dónde y cómo se almacenan',
    content:
      'Los datos se resguardan en servidores protegidos con cifrado y medidas de seguridad estándar para evitar accesos no autorizados o filtraciones.',
  },
  {
    id: 'sec-05',
    num: '05',
    menuTitle: 'Actividades con IA',
    title: 'Actividades de aprendizaje con IA',
    content:
      'Las consultas o interacciones de apoyo educativo procesadas mediante inteligencia artificial respetan la privacidad y no comparten información confidencial no consentida.',
  },
  {
    id: 'sec-06',
    num: '06',
    menuTitle: 'Derechos ARCO',
    title: 'Ejercicio de Derechos ARCO',
    content:
      'Tienes derecho a Acceder, Rectificar, Cancelar u Oponerte al tratamiento de tus datos personales. Puedes enviar tu solicitud directamente a través del portal de Derechos ARCO en cualquier momento.',
    hasArcoAction: true,
  },
  {
    id: 'sec-07',
    num: '07',
    menuTitle: 'Eliminar la cuenta',
    title: 'Eliminación permanente de la cuenta',
    content:
      'Puedes solicitar la baja de tu cuenta en cualquier momento desde Mi Perfil > Eliminar cuenta. El proceso eliminará permanentemente tus datos conforme a la legislación aplicable.',
  },
];

export default function AvisoPrivacidadPage() {
  const [activeSection, setActiveSection] = React.useState('sec-01');
  const [isArcoModalOpen, setIsArcoModalOpen] = React.useState(false);
  const [legalDoc, setLegalDoc] = React.useState<LegalDocumentResponse | null>(null);

  React.useEffect(() => {
    let active = true;
    legalService
      .getCurrentDocument('PRIVACY_NOTICE')
      .then((doc) => {
        if (active) setLegalDoc(doc);
      })
      .catch(() => {
        // Si aún no hay documento publicado en el backend, se muestra el contenido base
      });
    return () => {
      active = false;
    };
  }, []);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full flex flex-col gap-8 pb-12">
      {/* ─────────────────────────────────────────────────────────────
          1. BREADCRUMB
      ───────────────────────────────────────────────────────────── */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-[#6B7280]">
        <Link href="/perfil" className="hover:text-[#17191B] transition-colors">
          Mi perfil
        </Link>
        <span>&gt;</span>
        <span className="text-[#17191B] font-semibold">Aviso de privacidad</span>
      </nav>

      {/* ─────────────────────────────────────────────────────────────
          2. CABECERA PRINCIPAL
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
          DOCUMENTOS LEGALES
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#17191B] tracking-tight">
          Aviso de privacidad
        </h1>
        <p className="text-base text-[#6B7280]">
          Cómo cuidamos la información de tu cuenta.
        </p>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. CONTENIDO: ÍNDICE LATERAL (IZQ) Y TEXTO LEGAL (DER)
      ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Columna Izquierda: Menú Lateral Sticky */}
        <aside className="lg:col-span-4 bg-white rounded-3xl border border-[#F0F1F2] p-6 shadow-sm sticky top-24">
          <span className="text-xs font-bold uppercase tracking-wider text-[#35C575] block mb-4">
            EN ESTA SECCIÓN
          </span>

          <nav className="flex flex-col gap-1.5">
            {SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                  className={`w-full py-2.5 px-3.5 rounded-xl text-left flex items-center gap-3 transition-all text-xs sm:text-sm font-medium ${
                    isActive
                      ? 'bg-[#ECF8F1] text-[#258B52] font-bold'
                      : 'text-[#6B7280] hover:bg-[#F9FAF9] hover:text-[#17191B]'
                  }`}
                >
                  <span className={`text-xs font-mono font-bold ${isActive ? 'text-[#35C575]' : 'text-[#9CA3AF]'}`}>
                    {sec.num}
                  </span>
                  <span>{sec.menuTitle}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Columna Derecha: Contenido del Documento */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-[#F0F1F2] p-6 sm:p-10 shadow-sm flex flex-col gap-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
              PRIVACIDAD DE TUS DATOS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#17191B] mt-1">
              {legalDoc?.title || 'Aviso de privacidad'}
            </h2>
            <p className="text-xs text-[#9CA3AF] mt-1.5 pb-6 border-b border-[#F0F1F2]">
              {legalDoc
                ? `Versión ${legalDoc.version} · Estado: ${legalDoc.estado}`
                : 'Versión académica · Borrador por revisar antes de su publicación'}
            </p>
            {legalDoc?.avisoAcademico && (
              <p className="text-xs text-[#258B52] bg-[#ECF8F1] border border-[#35C575]/20 rounded-xl px-4 py-2.5 mt-4 font-medium">
                {legalDoc.avisoAcademico}
              </p>
            )}
          </div>

          {legalDoc?.content ? (
            <div className="text-sm text-[#4B5563] leading-relaxed whitespace-pre-line">
              {legalDoc.content}
            </div>
          ) : null}

          {/* Lista de Secciones */}
          <div className="flex flex-col gap-10">
            {SECTIONS.map((sec) => (
              <section key={sec.id} id={sec.id} className="flex flex-col gap-2.5 scroll-mt-28">
                <div className="flex items-baseline gap-3">
                  <span className="text-sm font-mono font-bold text-[#35C575]">
                    {sec.num}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-[#17191B]">
                    {sec.title}
                  </h3>
                </div>
                <p className="text-sm text-[#4B5563] leading-relaxed pl-7">
                  {sec.content}
                </p>

                {sec.hasArcoAction && (
                  <div className="pl-7 mt-3">
                    <button
                      type="button"
                      onClick={() => setIsArcoModalOpen(true)}
                      className="bg-[#17191B] text-white text-xs sm:text-sm font-semibold py-3 px-6 rounded-full hover:bg-[#2A2E33] transition-colors inline-flex items-center gap-2 shadow-sm cursor-pointer"
                    >
                      Registrar solicitud ARCO
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </button>
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          4. MODAL DE SOLICITUD DE DERECHOS ARCO
      ───────────────────────────────────────────────────────────── */}
      <ArcoRequestModal
        isOpen={isArcoModalOpen}
        onClose={() => setIsArcoModalOpen(false)}
      />
    </div>
  );
}

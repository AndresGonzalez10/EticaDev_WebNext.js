'use client';

import * as React from 'react';
import Link from 'next/link';
import { legalService } from '@/lib/api';
import type { LegalDocumentResponse } from '@/types/api';

const TERMINOS_SECTIONS = [
  {
    id: 'term-01',
    num: '01',
    menuTitle: 'Uso educativo',
    title: 'Uso educativo',
    content:
      'El contenido de ÉticaDev se ofrece exclusivamente con fines de aprendizaje y formación profesional en tecnologías de la información. No constituye asesoría jurídica formal ni sustituye la orientación directa de profesionales del derecho.',
  },
  {
    id: 'term-02',
    num: '02',
    menuTitle: 'Tu cuenta',
    title: 'Tu cuenta de usuario',
    content:
      'Para utilizar las funciones de progreso, lecciones y repasos debes crear una cuenta personal. Está previsto que el servicio sea utilizado por personas de 18 años o más con fines formativos.',
  },
  {
    id: 'term-03',
    num: '03',
    menuTitle: 'Licencia de uso',
    title: 'Licencia de uso',
    content:
      'Puedes utilizar la aplicación para fines personales y académicos conforme a una licencia limitada, no exclusiva e intransferible. Queda prohibida la redistribución con fines comerciales.',
  },
  {
    id: 'term-04',
    num: '04',
    menuTitle: 'Contenido y autoría',
    title: 'Contenido y autoría intelectual',
    content:
      'Todos los materiales, textos, desafíos, ilustraciones de la mascota Tapi y casos prácticos son propiedad intelectual del equipo de estudiantes desarrolladores de ÉticaDev.',
  },
  {
    id: 'term-05',
    num: '05',
    menuTitle: 'Puntos e insignias',
    title: 'Puntos de experiencia e insignias',
    content:
      'Los puntos de experiencia (XP), niveles alcanzados e insignias obtenidas son elementos lúdicos y formativos sin valor monetario ni vinculación académica oficial externa.',
  },
  {
    id: 'term-06',
    num: '06',
    menuTitle: 'Disponibilidad',
    title: 'Disponibilidad del servicio',
    content:
      'El servicio se proporciona "tal cual" durante el ciclo académico escolar, pudiendo recibir actualizaciones técnicas, mantenimiento programado o mejoras pedagógicas.',
  },
  {
    id: 'term-07',
    num: '07',
    menuTitle: 'Tratamiento de datos',
    title: 'Tratamiento de datos personales',
    content:
      'El registro y uso de tus datos personales se rige de manera estricta por lo estipulado en nuestro Aviso de Privacidad y conforme a las normas éticas de protección de datos.',
  },
];

export default function TerminosCondicionesPage() {
  const [activeSection, setActiveSection] = React.useState('term-01');
  const [legalDoc, setLegalDoc] = React.useState<LegalDocumentResponse | null>(null);

  React.useEffect(() => {
    let active = true;
    legalService
      .getCurrentDocument('TERMS')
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
        <span className="text-[#17191B] font-semibold">Términos y condiciones</span>
      </nav>

      {/* ─────────────────────────────────────────────────────────────
          2. CABECERA PRINCIPAL
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#35C575]">
          DOCUMENTOS LEGALES
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#17191B] tracking-tight">
          Términos y condiciones
        </h1>
        <p className="text-base text-[#6B7280]">
          Conoce las reglas para utilizar ÉticaDev.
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
            {TERMINOS_SECTIONS.map((sec) => {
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
              CONDICIONES DEL SERVICIO
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#17191B] mt-1">
              {legalDoc?.title || 'Términos y condiciones'}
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
            {TERMINOS_SECTIONS.map((sec) => (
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
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

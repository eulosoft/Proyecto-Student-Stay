import { ChevronDown, Search, Mail, Headphones } from 'lucide-react';
import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

export const HelpView = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: '¿Cómo funciona UniStay?',
      answer: 'UniStay conecta estudiantes con viviendas verificadas cerca de sus universidades. Busca, filtra por tus criterios y reserva el alojamiento ideal en minutos.',
    },
    {
      question: '¿Son seguras todas las viviendas?',
      answer: 'Sí, verificamos anfitriones y propiedades cuidadosamente. Revisamos documentación, comprobamos identidad y garantizamos reseñas reales de otros estudiantes.',
    },
    {
      question: '¿Qué hacer si tengo un problema con mi alojamiento?',
      answer: 'Nuestro equipo de soporte está disponible 24/7. Contáctanos por la plataforma, email o teléfono y resolveremos tu inconveniente rápidamente.',
    },
    {
      question: '¿Cuál es la política de cancelación?',
      answer: 'Las políticas de cancelación varían según el anfitrión. Puedes ver las condiciones antes de confirmar tu reserva y todas las contrataciones cuentan con protección de pagos.',
    },
    {
      question: '¿Puedo publicar mi propia vivienda?',
      answer: 'Sí, cualquier propietario puede publicar su alojamiento. Solo completa el formulario con fotos, descripción y detalles de la propiedad.',
    },
    {
      question: '¿Hay comisiones ocultas?',
      answer: 'No, somos transparentes con los precios. El precio que ves incluye todo, sin cargos sorpresa ni comisiones ocultas.',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-8 py-16 space-y-12">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] items-end">
        <div>
          <h1 className="text-5xl font-extrabold text-primary dark:text-white mb-4 italic leading-tight">
            Centro de ayuda y soporte
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl">
            Aquí encontrarás respuestas rápidas, un buscador de preguntas frecuentes y atención directa cuando lo necesites.
          </p>
        </div>
        <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-6 shadow-sm">
          <div className="flex items-center gap-3 text-secondary dark:text-indigo-300 mb-4">
            <Search size={20} />
            <span className="font-semibold uppercase tracking-[0.2em] text-sm">Buscar FAQ</span>
          </div>
          <input
            type="text"
            placeholder="¿Cómo cambio mi contraseña?"
            className="w-full rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-5 py-4 text-slate-900 dark:text-white focus:ring-2 focus:ring-secondary outline-none transition-all"
          />
        </div>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 shadow-sm overflow-hidden transition-all duration-300">
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full px-6 py-5 flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors duration-300"
            >
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white text-left">{faq.question}</h3>
              <ChevronDown
                size={24}
                className={`text-secondary dark:text-indigo-400 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}
              />
            </button>
            {openIndex === index && (
              <div className="px-6 py-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 leading-relaxed animate-slideDown">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-8 shadow-sm">
          <div className="flex items-center gap-4 mb-4 text-secondary dark:text-indigo-300">
            <Mail size={24} />
            <div>
              <p className="text-sm uppercase tracking-[0.2em] font-bold">Email de soporte</p>
              <p className="text-slate-600 dark:text-slate-400">soporte@unistay.com</p>
            </div>
          </div>
          <p className="text-slate-600 dark:text-slate-400">Escribe tus dudas y nuestro equipo te responderá en menos de 24 horas.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-8 shadow-sm">
          <div className="flex items-center gap-4 mb-4 text-secondary dark:text-indigo-300">
            <Headphones size={24} />
            <div>
              <p className="text-sm uppercase tracking-[0.2em] font-bold">Soporte telefónico</p>
              <p className="text-slate-600 dark:text-slate-400">+34 900 123 456</p>
            </div>
          </div>
          <p className="text-slate-600 dark:text-slate-400">Atención rápida y personalizada para resolver tus incidencias.</p>
        </div>
      </div>
    </div>
  );
};

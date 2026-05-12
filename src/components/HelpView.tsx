import { ChevronDown } from 'lucide-react';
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
      answer: 'UniStay es una plataforma que conecta estudiantes con viviendas verificadas cerca de sus universidades. Simplemente busca, filtra por tus criterios y reserva tu alojamiento ideal en minutos.',
    },
    {
      question: '¿Son seguras todas las viviendas?',
      answer: 'Sí, todos nuestros anfitriones y propiedades se verifican cuidadosamente. Realizamos comprobaciones de identidad, revisamos documentación de la propiedad y contamos con reseñas de otros estudiantes.',
    },
    {
      question: '¿Qué hacer si tengo un problema con mi alojamiento?',
      answer: 'Nuestro equipo de soporte está disponible 24/7. Puedes contactarnos a través de la plataforma, por email o por teléfono. Estamos aquí para resolver cualquier inconveniente rápidamente.',
    },
    {
      question: '¿Cuál es la política de cancelación?',
      answer: 'Las políticas de cancelación varían según el anfitrión. Puedes ver la política específica antes de confirmar tu reserva. Ofrecemos protección de pagos en todos los casos.',
    },
    {
      question: '¿Puedo publicar mi propia vivienda?',
      answer: 'Claro, cualquier propietario puede publicar su alojamiento en UniStay. Solo necesitas completar el formulario con fotos, descripción y detalles de la propiedad.',
    },
    {
      question: '¿Hay comisiones ocultas?',
      answer: 'No, somos transparentes con los precios. El precio que ves incluye todo. No hay comisiones ocultas ni cargos sorpresas.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-8 py-16">
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold text-primary dark:text-white mb-4 italic">
          Centro de Ayuda
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Encuentra respuestas a las preguntas más frecuentes sobre UniStay.
        </p>
      </div>

      {/* FAQ Accordion */}
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="glass-card rounded-2xl border overflow-hidden transition-all duration-300"
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors duration-300"
            >
              <h3 className="text-lg font-bold text-primary dark:text-white text-left">
                {faq.question}
              </h3>
              <ChevronDown
                size={24}
                className={`text-secondary dark:text-indigo-400 transition-transform duration-300 flex-shrink-0 ml-4 ${
                  openIndex === index ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openIndex === index && (
              <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/30 text-slate-700 dark:text-slate-300 leading-relaxed animate-slideDown">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Contact Section */}
      <div className="mt-16 glass-card rounded-3xl p-8 border text-center">
        <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">
          ¿Necesitas más ayuda?
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          Si no encontraste la respuesta, contacta con nuestro equipo de soporte.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="mailto:soporte@unistay.com"
            className="px-6 py-3 rounded-lg bg-secondary text-white font-bold hover:bg-primary transition-all duration-300"
          >
            Enviar Email
          </a>
          <a
            href="tel:+34900123456"
            className="px-6 py-3 rounded-lg border border-secondary text-secondary dark:text-indigo-400 font-bold hover:bg-secondary/10 dark:hover:bg-secondary/20 transition-all duration-300"
          >
            Llamar Ahora
          </a>
        </div>
      </div>
    </div>
  );
};

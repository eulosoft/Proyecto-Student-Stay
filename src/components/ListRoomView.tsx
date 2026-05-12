import { Upload, CheckCircle } from 'lucide-react';
import { useState } from 'react';

const steps = [
  { number: 1, title: 'Información Básica' },
  { number: 2, title: 'Amenidades' },
  { number: 3, title: 'Fotos' },
  { number: 4, title: 'Precio' },
];

export const ListRoomView = () => {
  const [step, setStep] = useState(1);

  return (
    <div className="max-w-5xl mx-auto px-8 py-16 space-y-10">
      <div className="space-y-4">
        <h1 className="text-5xl font-extrabold text-primary dark:text-white mb-2 italic leading-tight">
          Publica tu alojamiento con confianza
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl">
          Te acompañamos paso a paso para que tu oferta llegue a más estudiantes interesados.
        </p>
      </div>

      <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-6 shadow-sm">
        <div className="flex items-center gap-4 justify-between mb-8">
          <div className="text-sm uppercase tracking-[0.3em] font-semibold text-secondary dark:text-indigo-300">
            Progreso de publicación
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-400">Paso {step} de 4</div>
        </div>

        <div className="grid gap-4 sm:grid-cols-4">
          {steps.map((item) => (
            <div key={item.number} className="flex flex-col items-center gap-3 text-center">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                  item.number <= step
                    ? 'bg-gradient-to-r from-secondary to-primary text-white shadow-lg'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                {item.number <= step ? <CheckCircle size={18} /> : item.number}
              </div>
              <span className={`text-xs font-semibold ${item.number <= step ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>
                {item.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card rounded-3xl border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-950/90 backdrop-blur-sm p-8 shadow-xl">
        {step === 1 && (
          <div className="space-y-8">
            <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-6">
              <h2 className="text-2xl font-bold text-primary dark:text-white mb-2">Información básica</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Agrega los datos principales para que tu anuncio se vea profesional y confiable.</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-800 dark:text-white mb-2">Título del alojamiento</label>
                <input
                  type="text"
                  placeholder="Ej: Habitación moderna en Chamberí"
                  className="w-full px-5 py-4 rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-secondary outline-none transition-all"
                />
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-bold text-slate-800 dark:text-white mb-2">Ubicación</label>
                  <input
                    type="text"
                    placeholder="Ej: Chamberí, Madrid"
                    className="w-full px-5 py-4 rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-secondary outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-800 dark:text-white mb-2">Tipo de alojamiento</label>
                  <select className="w-full px-5 py-4 rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-secondary outline-none transition-all">
                    <option>Habitación privada</option>
                    <option>Apartamento</option>
                    <option>Residencia</option>
                    <option>Loft</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-800 dark:text-white mb-2">Descripción</label>
                <textarea
                  placeholder="Describe las ventajas de tu alojamiento..."
                  rows={5}
                  className="w-full px-5 py-4 rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-secondary outline-none transition-all resize-none"
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8">
            <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-6">
              <h2 className="text-2xl font-bold text-primary dark:text-white mb-2">Amenidades</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Elige los servicios que más buscan los estudiantes para aumentar el interés en tu publicación.</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {['WiFi', 'Aire acondicionado', 'Cocina', 'Lavadora', 'Parking', 'Jardín', 'Gym', 'Balcón'].map((amenity) => (
                <label
                  key={amenity}
                  className="flex items-center gap-3 rounded-3xl border border-slate-200 dark:border-slate-700 p-4 hover:border-secondary dark:hover:border-indigo-400 hover:bg-secondary/5 dark:hover:bg-secondary/10 cursor-pointer transition-all duration-300"
                >
                  <input type="checkbox" className="w-5 h-5 accent-secondary" />
                  <span className="font-semibold text-slate-800 dark:text-white">{amenity}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8">
            <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-6">
              <h2 className="text-2xl font-bold text-primary dark:text-white mb-2">Fotos</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Sube imágenes limpias y bien iluminadas para que tu alojamiento destaque.</p>
            </div>

            <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-3xl p-10 text-center hover:border-secondary dark:hover:border-indigo-400 transition-all duration-300 cursor-pointer bg-slate-50 dark:bg-slate-950">
              <Upload size={50} className="mx-auto mb-4 text-slate-400 dark:text-slate-600" />
              <p className="text-lg font-semibold text-slate-800 dark:text-white mb-2">Arrastra tus fotos aquí</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Aceptamos PNG, JPG y JPEG. Recomendado mínimo 3 imágenes.</p>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-8">
            <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-6">
              <h2 className="text-2xl font-bold text-primary dark:text-white mb-2">Precio</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Define un precio justo y competitivo para recibir solicitudes más rápido.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className="block text-sm font-bold text-slate-800 dark:text-white mb-2">Precio mensual (€)</label>
                <div className="relative">
                  <span className="absolute left-5 top-4 text-xl font-bold text-secondary dark:text-indigo-400">€</span>
                  <input
                    type="number"
                    placeholder="500"
                    className="w-full pl-12 pr-4 py-4 rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-secondary outline-none transition-all text-lg"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-800 dark:text-white mb-2">Disponibilidad</label>
                <input
                  type="date"
                  className="w-full px-5 py-4 rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-secondary outline-none transition-all"
                />
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-4 mt-10 border-t border-slate-200 dark:border-slate-700 pt-6 sm:flex-row">
          <button
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className="px-6 py-4 rounded-3xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
          >
            Anterior
          </button>
          <div className="flex-1"></div>
          {step < 4 ? (
            <button
              onClick={() => setStep(Math.min(4, step + 1))}
              className="px-6 py-4 rounded-3xl bg-gradient-to-r from-secondary to-primary text-white font-bold hover:shadow-lg transition-all duration-300"
            >
              Siguiente
            </button>
          ) : (
            <button className="px-6 py-4 rounded-3xl bg-gradient-to-r from-secondary to-primary text-white font-bold hover:shadow-lg transition-all duration-300">
              Publicar Alojamiento
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

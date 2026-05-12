import { Upload, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export const ListRoomView = () => {
  const [step, setStep] = useState(1);

  const steps = [
    { number: 1, title: 'Información Básica', icon: '📝' },
    { number: 2, title: 'Amenidades', icon: '✨' },
    { number: 3, title: 'Fotos', icon: '📸' },
    { number: 4, title: 'Precio', icon: '💰' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-8 py-16">
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold text-primary dark:text-white mb-4 italic">
          Publica tu Alojamiento
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Llena el formulario para publicar tu habitación o apartamento en UniStay.
        </p>
      </div>

      {/* Progress Steps */}
      <div className="mb-12">
        <div className="flex justify-between mb-8">
          {steps.map((s) => (
            <div key={s.number} className="flex flex-col items-center flex-1">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center font-bold mb-2 transition-all duration-300 ${
                  s.number <= step
                    ? 'bg-gradient-to-r from-secondary to-primary text-white scale-110 shadow-lg'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                {s.number < step ? <CheckCircle size={24} /> : s.number}
              </div>
              <span
                className={`text-sm font-semibold text-center ${
                  s.number <= step
                    ? 'text-primary dark:text-white'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {s.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <div className="glass-card rounded-3xl p-8 border">
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">
              Información Básica
            </h2>
            <div>
              <label className="block text-sm font-bold text-primary dark:text-white mb-2">
                Título del Alojamiento
              </label>
              <input
                type="text"
                placeholder="Ej: Habitación moderna en Chamberí"
                className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-secondary outline-none transition-all"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-primary dark:text-white mb-2">
                  Ubicación
                </label>
                <input
                  type="text"
                  placeholder="Ej: Chamberí, Madrid"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-secondary outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-primary dark:text-white mb-2">
                  Tipo de Alojamiento
                </label>
                <select className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-secondary outline-none transition-all">
                  <option>Habitación privada</option>
                  <option>Apartamento</option>
                  <option>Residencia</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-primary dark:text-white mb-2">
                Descripción
              </label>
              <textarea
                placeholder="Describe tu alojamiento..."
                rows={5}
                className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-secondary outline-none transition-all resize-none"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">
              Amenidades
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {['WiFi', 'Aire acondicionado', 'Cocina', 'Lavadora', 'Parking', 'Jardín', 'Gym', 'Balcón'].map((amenity) => (
                <label
                  key={amenity}
                  className="flex items-center gap-2 p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-secondary dark:hover:border-indigo-400 hover:bg-secondary/5 dark:hover:bg-secondary/10 cursor-pointer transition-all duration-300"
                >
                  <input type="checkbox" className="w-4 h-4" />
                  <span className="text-slate-700 dark:text-slate-300 font-medium">{amenity}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">
              Fotos
            </h2>
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 text-center hover:border-secondary dark:hover:border-indigo-400 transition-all duration-300 cursor-pointer">
              <Upload size={48} className="mx-auto mb-4 text-slate-400 dark:text-slate-600" />
              <p className="text-slate-600 dark:text-slate-400 font-semibold mb-2">
                Arrastra fotos aquí o haz clic para seleccionar
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-500">
                PNG, JPG hasta 10MB. Mínimo 3 fotos recomendado.
              </p>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">
              Precio
            </h2>
            <div>
              <label className="block text-sm font-bold text-primary dark:text-white mb-2">
                Precio Mensual (€)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-xl font-bold text-secondary dark:text-indigo-400">
                  €
                </span>
                <input
                  type="number"
                  placeholder="0"
                  className="w-full pl-8 pr-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-secondary outline-none transition-all text-lg"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-primary dark:text-white mb-2">
                Disponibilidad
              </label>
              <input
                type="date"
                className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-secondary outline-none transition-all"
              />
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-4 mt-8 pt-8 border-t border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className="px-6 py-3 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
          >
            Anterior
          </button>
          <div className="flex-1" />
          {step < 4 ? (
            <button
              onClick={() => setStep(Math.min(4, step + 1))}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-secondary to-primary text-white font-bold hover:shadow-lg transition-all duration-300"
            >
              Siguiente
            </button>
          ) : (
            <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-secondary to-primary text-white font-bold hover:shadow-lg transition-all duration-300">
              Publicar Alojamiento
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
